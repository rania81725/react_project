// src/components/Admin/ProjectsAdminPage.jsx
import { useEffect, useState } from 'react';
import { getProjects, createProject, updateProject, deleteProject } from '../../api/projectsApi';
import ProjectsTable from './ProjectsTable';
import ProjectForm from './ProjectForm';

function ProjectsAdminPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingProject, setEditingProject] = useState(null);

  // Charger les projets
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProjects();
        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Créer un projet
  async function handleCreate(projectData) {
    try {
      setLoading(true);
      const created = await createProject(projectData);
      setProjects((prev) => [...prev, created]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Mettre à jour un projet
  async function handleUpdate(id, projectData) {
    try {
      setLoading(true);
      const updated = await updateProject(id, projectData);
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? updated : p))
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Supprimer un projet
  async function handleDelete(id) {
    try {
      setLoading(true);
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Éditer un projet
  function handleEditClick(project) {
    setEditingProject(project);
  }

  // Annuler l'édition
  function handleCancelEdit() {
    setEditingProject(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Gestion des Projets
          </h1>
          <p className="text-gray-600 mt-2">
            Créez, modifiez et gérez vos projets portfolio
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <ProjectForm
          key={editingProject ? editingProject.id : 'new'}
          initialProject={editingProject}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onCancel={handleCancelEdit}
          loading={loading}
        />

        <ProjectsTable
          projects={projects}
          loading={loading}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />

        <div className="mt-8 text-sm text-gray-500">
          <p>
            <strong>Note :</strong> {projects.length} projet(s) au total
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProjectsAdminPage;