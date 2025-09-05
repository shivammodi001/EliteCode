import { useEffect, useState } from 'react';
import axiosClient from '../utils/axiosClient';

const AdminUpdate = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProblem, setEditingProblem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'Easy',
    tags: '',
    visibleTestCases: [],
    hiddenTestCases: [],
    startCode: [],
    referenceSolution: []
  });

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get('/problem/getAllProblem');
      setProblems(data);
    } catch (err) {
      setError('Failed to fetch problems');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (problem) => {
    setEditingProblem(problem);
    setFormData({
      title: problem.title,
      description: problem.description || '',
      difficulty: problem.difficulty,
      tags: Array.isArray(problem.tags) ? problem.tags.join(', ') : problem.tags,
      visibleTestCases: problem.visibleTestCases || [],
      hiddenTestCases: problem.hiddenTestCases || [],
      startCode: problem.startCode || [],
      referenceSolution: problem.referenceSolution || []
    });
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleArrayChange = (field, index, key, value) => {
    const updatedArray = [...formData[field]];
    updatedArray[index][key] = value;
    setFormData(prev => ({
      ...prev,
      [field]: updatedArray
    }));
  };

  const handleAddArrayItem = (field, newItem) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], newItem]
    }));
  };

  const handleRemoveArrayItem = (field, index) => {
    const updatedArray = [...formData[field]];
    updatedArray.splice(index, 1);
    setFormData(prev => ({
      ...prev,
      [field]: updatedArray
    }));
  };

  const handleUpdate = async () => {
    if (!editingProblem) return;

    try {
      const updateData = {
        title: formData.title || editingProblem.title,
        description: formData.description || editingProblem.description,
        difficulty: formData.difficulty || editingProblem.difficulty,
        tags: formData.tags
          ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
          : editingProblem.tags,
        visibleTestCases: formData.visibleTestCases.length
          ? formData.visibleTestCases
          : editingProblem.visibleTestCases,
        hiddenTestCases: formData.hiddenTestCases.length
          ? formData.hiddenTestCases
          : editingProblem.hiddenTestCases,
        startCode: formData.startCode.length
          ? formData.startCode
          : editingProblem.startCode,
        referenceSolution: formData.referenceSolution.length
          ? formData.referenceSolution
          : editingProblem.referenceSolution
      };

      const { data } = await axiosClient.put(
        `/problem/update/${editingProblem._id}`,
        updateData
      );

      setProblems(prev =>
        prev.map(problem => (problem._id === editingProblem._id ? data : problem))
      );

      setShowModal(false);
      setEditingProblem(null);
      alert('Problem updated successfully!');
    } catch (err) {
      setError('Failed to update problem');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error shadow-lg my-4">
        <div>
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Update Problems</h1>

      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box max-w-5xl overflow-y-auto max-h-[90vh]">
            <h3 className="font-bold text-lg mb-4">Edit Problem: {editingProblem?.title}</h3>

            <div className="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label className="label"><span className="label-text">Title</span></label>
                <input type="text" name="title" value={formData.title} onChange={handleInputChange} className="input input-bordered w-full" />
              </div>

              <div>
                <label className="label"><span className="label-text">Description</span></label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} className="textarea textarea-bordered w-full" rows={3}></textarea>
              </div>

              <div>
                <label className="label"><span className="label-text">Difficulty</span></label>
                <select name="difficulty" value={formData.difficulty} onChange={handleInputChange} className="select select-bordered w-full">
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div>
                <label className="label"><span className="label-text">Tags (comma-separated)</span></label>
                <input type="text" name="tags" value={formData.tags} onChange={handleInputChange} className="input input-bordered w-full" />
              </div>

              {/* Visible Test Cases */}
              <div>
                <label className="label"><span className="label-text">Visible Test Cases</span></label>
                {formData.visibleTestCases.map((tc, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input type="text" placeholder="Input" value={tc.input} onChange={(e) => handleArrayChange('visibleTestCases', index, 'input', e.target.value)} className="input input-bordered w-1/2" />
                    <input type="text" placeholder="Output" value={tc.output} onChange={(e) => handleArrayChange('visibleTestCases', index, 'output', e.target.value)} className="input input-bordered w-1/2" />
                    <button className="btn btn-error btn-sm" onClick={() => handleRemoveArrayItem('visibleTestCases', index)}>Remove</button>
                  </div>
                ))}
                <button className="btn btn-primary btn-sm" onClick={() => handleAddArrayItem('visibleTestCases', {input:'', output:''})}>Add Test Case</button>
              </div>

              {/* Reference Solutions */}
              <div>
                <label className="label"><span className="label-text">Reference Solutions</span></label>
                {formData.referenceSolution.map((sol, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input type="text" placeholder="Language" value={sol.language} onChange={(e) => handleArrayChange('referenceSolution', index, 'language', e.target.value)} className="input input-bordered w-1/4" />
                    <textarea placeholder="Complete Code" value={sol.completeCode} onChange={(e) => handleArrayChange('referenceSolution', index, 'completeCode', e.target.value)} className="textarea textarea-bordered w-3/4" rows={2}></textarea>
                    <button className="btn btn-error btn-sm" onClick={() => handleRemoveArrayItem('referenceSolution', index)}>Remove</button>
                  </div>
                ))}
                <button className="btn btn-primary btn-sm" onClick={() => handleAddArrayItem('referenceSolution', {language:'', completeCode:''})}>Add Solution</button>
              </div>

            </div>

            <div className="modal-action">
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleUpdate}>Update Problem</button>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Difficulty</th>
              <th>Tags</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {problems.map((problem, index) => (
              <tr key={problem._id}>
                <th>{index + 1}</th>
                <td>{problem.title}</td>
                <td>
                  <span className={`badge ${problem.difficulty === 'Easy' ? 'badge-success' : problem.difficulty === 'Medium' ? 'badge-warning' : 'badge-error'}`}>
                    {problem.difficulty}
                  </span>
                </td>
                <td>
                  <div className="flex flex-wrap gap-1">
                    {Array.isArray(problem.tags) ? problem.tags.map((tag,i)=><span key={i} className="badge badge-outline">{tag}</span>) : <span className="badge badge-outline">{problem.tags}</span>}
                  </div>
                </td>
                <td>
                  <button onClick={() => openEditModal(problem)} className="btn btn-sm btn-primary">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUpdate;
