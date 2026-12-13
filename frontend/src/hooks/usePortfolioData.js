// #new start - REST data with an instant local fallback (API stays optional)
import { useEffect, useState } from 'react';
import { API_BASE, getProfile, getProjects, getSkills } from '../lib/api.js';
import { profile as localProfile, projects as localProjects, skillGroups as localSkills } from '../data/content.js';

// #new start - only call the API when one exists: the Vite dev proxy, or VITE_API_URL at build time.
// On a static host (Cloudflare Pages) this stays false, so the page never fires doomed /api/* requests.
const USE_API = import.meta.env.DEV || Boolean(API_BASE);
// #new end

function inferFilters(project) {
  const haystack = `${project.category || ''} ${(project.technologies || project.stack || []).join(' ')}`.toLowerCase();
  // #new start - word matching, because substrings misfire: "MediaPipe" contains "api".
  const words = new Set(haystack.split(/[^a-z0-9+#]+/).filter(Boolean));
  const filters = [];
  if (words.has('ai') || words.has('ml') || words.has('vision') || haystack.includes('computer vision')) {
    filters.push('ai');
  }
  if (
    words.has('backend') ||
    words.has('api') ||
    words.has('apis') ||
    words.has('rest') ||
    words.has('django') ||
    words.has('database')
  ) {
    filters.push('backend');
  }
  return filters;
  // #new end
}

function normalizeProject(project, index) {
  return {
    id: project.id || `project-${index + 1}`,
    no: String(index + 1).padStart(2, '0'),
    name: project.name || '',
    category: project.category || '',
    description: project.description || '',
    stack: project.stack || project.technologies || [],
    status: project.status || '',
    tone: project.tone || ['blue', 'red', 'violet'][index % 3],
    filters: project.filters || inferFilters(project),
    link: project.link || project.github || '',
  };
}

function normalizeGroups(groups) {
  const meta = new Map(localSkills.map((group) => [group.title.toLowerCase(), group]));
  return groups.map((group, index) => {
    const title = group.title || group.group || `Group ${index + 1}`;
    const match = meta.get(title.toLowerCase());
    return {
      id: group.id || match?.id || `group-${index + 1}`,
      title,
      icon: group.icon || match?.icon || 'code',
      items: Array.isArray(group.items) ? group.items : [],
    };
  });
}

export function usePortfolioData() {
  const [data, setData] = useState({
    profile: localProfile,
    projects: localProjects,
    skillGroups: localSkills,
    source: 'local',
  });

  useEffect(() => {
    if (!USE_API) return undefined;

    let cancelled = false;

    async function load() {
      const [profileResult, projectsResult, skillsResult] = await Promise.allSettled([
        getProfile(),
        getProjects(),
        getSkills(),
      ]);
      if (cancelled) return;

      const next = {
        profile: localProfile,
        projects: localProjects,
        skillGroups: localSkills,
        source: 'local',
      };
      let hits = 0;

      if (profileResult.status === 'fulfilled' && profileResult.value?.name) {
        const value = profileResult.value;
        next.profile = {
          ...localProfile,
          ...value,
          github: value.socials?.github || localProfile.github,
          linkedin: value.socials?.linkedin ?? localProfile.linkedin,
          focus: Array.isArray(value.focus) ? value.focus : localProfile.focus,
        };
        hits += 1;
      }

      if (projectsResult.status === 'fulfilled' && Array.isArray(projectsResult.value?.projects)) {
        next.projects = projectsResult.value.projects.map(normalizeProject);
        hits += 1;
      }

      if (skillsResult.status === 'fulfilled' && Array.isArray(skillsResult.value?.groups)) {
        next.skillGroups = normalizeGroups(skillsResult.value.groups);
        hits += 1;
      }

      next.source = hits > 0 ? 'api' : 'local';
      setData(next);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return data;
}
// #new end
