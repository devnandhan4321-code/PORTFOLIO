from rest_framework import serializers
from .models import ContactMessage

class ContactMessageSerializer(serializers.ModelSerializer):
    # #new start - hidden honeypot field; real users leave it empty
    website = serializers.CharField(
        required=False,
        allow_blank=True,
        write_only=True,
        max_length=200,
    )
    # #new end

    class Meta:
        model = ContactMessage
        # previous: fields = ['id', 'name', 'email', 'message', 'created_at']
        # #new start
        fields = ['id', 'name', 'email', 'message', 'created_at', 'website']
        extra_kwargs = {
            'email': {'max_length': 254},
            'name': {'max_length': 120},
            'message': {'max_length': 4000},
        }
        # #new end
        read_only_fields = ['id', 'created_at']

    # #new start - reject bot submissions without saving, ignore the honeypot value
    def validate(self, attrs):
        if attrs.get('website'):
            raise serializers.ValidationError('This submission could not be accepted.')
        attrs.pop('website', None)
        return attrs
    # #new end

    # #new start - normalise the email so lookups/filtering stay consistent
    def validate_email(self, value):
        return value.strip().lower()
    # #new end

    def validate_name(self, value):
        value = value.strip()
        if len(value) < 2:
            raise serializers.ValidationError('Please enter at least 2 characters.')
        return value

    def validate_message(self, value):
        value = value.strip()
        if len(value) < 10:
            raise serializers.ValidationError('Please enter at least 10 characters.')
        return value
