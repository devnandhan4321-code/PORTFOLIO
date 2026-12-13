from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import ContactMessage
from .serializers import ContactMessageSerializer

PROFILE = {
    'name': 'Devnandhan M',
    'role': 'Python Full-Stack Developer',
    'location': 'Kerala, India',
    'email': 'devnandhan4321@gmail.com',
    'summary': 'Computer Science and Engineering background, focused on Python full-stack development, REST APIs and practical software projects.',
    'focus': ['Python', 'Django', 'Django REST Framework', 'React', 'SQL'],
    'socials': {
        'github': 'https://github.com/devnandhan4321-code',
        'linkedin': '',
    },
}
# #new start - project + skill content aligned with frontend/src/data/content.js
PROJECTS = [
    {'id': 'drivemate-ai', 'name': 'DriveMate AI', 'category': 'AI · Computer Vision · Driver Safety', 'description': 'A personalized driver-assistance concept that monitors attention and fatigue, then responds with timely alerts and a helpful assistant experience.', 'technologies': ['Python', 'OpenCV', 'MediaPipe', 'AI'], 'status': 'Final-year project', 'tone': 'blue'},
    {'id': 'employee-management-api', 'name': 'Employee Management API', 'category': 'Backend · REST API', 'description': 'A Django REST Framework API for employee records, token authentication, role-based permissions and clean CRUD operations.', 'technologies': ['Python', 'Django REST Framework', 'SQLite', 'Postman'], 'status': 'Academic project', 'tone': 'red', 'github': 'https://github.com/devnandhan4321-code/Employee-Management-API'},
    {'id': 'study-tracker', 'name': 'Study Tracker', 'category': 'Backend · Productivity', 'description': 'A study-session tracker concept for recording work, organising tasks and reviewing progress through API-driven data.', 'technologies': ['Python', 'Django', 'DRF', 'SQL'], 'status': 'Project concept', 'tone': 'violet'},
]
SKILLS = [
    {'group': 'Languages', 'items': ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS']},
    {'group': 'Backend & APIs', 'items': ['Django', 'Django REST Framework', 'Flask', 'REST APIs']},
    {'group': 'Frontend', 'items': ['React', 'Responsive UI', 'Bootstrap', 'DOM & Fetch']},
    {'group': 'Data & Tools', 'items': ['MySQL', 'SQLite', 'MongoDB', 'Git & GitHub', 'Postman', 'OpenCV']},
]
# #new end

# #new start - cache the read-only content so repeat visits skip view work
def cached_response(data, seconds=600):
    response = Response(data)
    response['Cache-Control'] = f'public, max-age={seconds}, stale-while-revalidate=60'
    return response
# #new end


class ProfileView(APIView):
    def get(self, request):
        # previous: return Response(PROFILE)
        return cached_response(PROFILE)  # #new


class ProjectListView(APIView):
    def get(self, request):
        # previous: return Response({'count': len(PROJECTS), 'projects': PROJECTS})
        return cached_response({'count': len(PROJECTS), 'projects': PROJECTS})  # #new


class SkillListView(APIView):
    def get(self, request):
        # previous: return Response({'groups': SKILLS})
        return cached_response({'groups': SKILLS})  # #new


class ContactCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    # #new start - per-scope limit (5/hour) instead of throttling the whole API
    throttle_scope = 'contact'
    # #new end

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response({'message': 'Thanks. Your message has been received.'}, status=status.HTTP_201_CREATED)
