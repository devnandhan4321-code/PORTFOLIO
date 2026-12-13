from django.urls import path
from .views import ProfileView, ProjectListView, SkillListView, ContactCreateView

urlpatterns = [
    path('profile/', ProfileView.as_view(), name='profile'),
    path('projects/', ProjectListView.as_view(), name='projects'),
    path('skills/', SkillListView.as_view(), name='skills'),
    path('contact/', ContactCreateView.as_view(), name='contact'),
]
