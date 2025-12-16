// src/components/Admin/ProjectForm.jsx
import { useState, useEffect } from 'react';

function ProjectForm({ initialProject, onCreate, onUpdate, onCancel, loading }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techStack, setTechStack] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [status, setStatus] = useState('draft');

  // Pré-remplir si en mode édition
  useEffect(() => {
    if (initialProject) {
      setTitle(initialProject.title || '');
      setDescription(initialProject.description || '');
      setTechStack(initialProject.techStack?.join(', ') || '');
      setGithubUrl(initialProject.githubUrl || '');
      setLiveUrl(initialProject.liveUrl || '');
      setStatus(initialProject.status || 'draft');
    } else {
      resetForm();
    }
  }, [initialProject]);

  // Réinitialiser le formulaire
  function resetForm() {
    setTitle('');
    setDescription('');
    setTechStack('');
    setGithubUrl('');
    setLiveUrl('');
    setStatus('draft');
  }

  // Gérer la soumission
  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const projectData = {
      title,
      description,
      techStack: techStack.split(',').map(tech => tech.trim()).filter(tech => tech),
      githubUrl,
      liveUrl,
      status,
      createdAt: initialProject ? initialProject.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (initialProject) {
      await onUpdate(initialProject.id, projectData);
    } else {
      await onCreate(projectData);
      resetForm();
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        {initialProject ? 'Modifier le projet' : 'Nouveau projet'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Titre *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Nom du projet"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stack technique
            </label>
            <input
              type="text"
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="React, Tailwind, Node.js"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="Description détaillée du projet..."
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL GitHub
            </label>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="https://github.com/..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL Live
            </label>
            <input
              type="url"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="https://exemple.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Statut
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="draft">Brouillon</option>
              <option value="published">Publié</option>
              <option value="archived">Archivé</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          {initialProject && (
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Annuler
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:opacity-90 disabled:opacity-60"
          >
            {loading ? 'Enregistrement...' : initialProject ? 'Mettre à jour' : 'Créer le projet'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProjectForm;