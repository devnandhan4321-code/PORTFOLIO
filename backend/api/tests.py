# #new start - API regression tests (the contact endpoint previously returned 500)
from django.core.cache import cache
from django.test import TestCase

from .models import ContactMessage


class PortfolioApiTests(TestCase):
    def setUp(self):
        # Throttle counters live in the cache; keep each test independent.
        cache.clear()

    def test_profile_returns_public_content(self):
        response = self.client.get('/api/profile/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['name'], 'Devnandhan M')
        self.assertIn('max-age', response['Cache-Control'])

    def test_projects_and_skills_are_served(self):
        projects = self.client.get('/api/projects/')
        skills = self.client.get('/api/skills/')
        self.assertEqual(projects.status_code, 200)
        self.assertEqual(projects.json()['count'], len(projects.json()['projects']))
        self.assertEqual(skills.status_code, 200)
        self.assertTrue(skills.json()['groups'])

    def test_contact_message_is_stored(self):
        response = self.client.post(
            '/api/contact/',
            {'name': 'Test User', 'email': 'TEST@Example.com', 'message': 'A valid message body.'},
            content_type='application/json',
        )
        self.assertEqual(response.status_code, 201)
        message = ContactMessage.objects.get()
        self.assertEqual(message.email, 'test@example.com')
        self.assertFalse(message.is_read)

    def test_contact_rejects_short_message(self):
        response = self.client.post(
            '/api/contact/',
            {'name': 'Test User', 'email': 'test@example.com', 'message': 'short'},
            content_type='application/json',
        )
        self.assertEqual(response.status_code, 400)
        self.assertIn('message', response.json())
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_contact_rejects_honeypot_submission(self):
        response = self.client.post(
            '/api/contact/',
            {
                'name': 'Spam Bot',
                'email': 'bot@example.com',
                'message': 'This looks like an automated submission.',
                'website': 'https://spam.example',
            },
            content_type='application/json',
        )
        self.assertEqual(response.status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)
# #new end
