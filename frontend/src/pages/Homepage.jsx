import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import axiosClient from "../utils/axiosClient";
import { logoutUser } from "../authSlice";
import { UserCircle, LogOut, Search } from "lucide-react";

function Homepage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [filters, setFilters] = useState({
    difficulty: "all",
    tag: "all",
    status: "all",
    search: "",
  });

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const { data } = await axiosClient.get("/problem/getAllProblem");
        setProblems(data);
      } catch (error) {
        console.error("Error fetching problems:", error);
      }
    };

    const fetchSolvedProblems = async () => {
      try {
        const { data } = await axiosClient.get("/problem/problemSolvedByUser");
        setSolvedProblems(data);
      } catch (error) {
        console.error("Error fetching solved problems:", error);
      }
    };

    fetchProblems();
    if (user) fetchSolvedProblems();
  }, [user]);

  const handleLogout = () => {
    dispatch(logoutUser());
    setSolvedProblems([]);
  };

  const filteredProblems = problems.filter((problem) => {
    
    const difficultyMatch =
      filters.difficulty === "all" || problem.difficulty === filters.difficulty;
    
    const tagMatch = filters.tag === "all" || problem.tags === filters.tag;
    
    const statusMatch =
      filters.status === "all" ||
      (filters.status === "solved" &&
        solvedProblems.some((sp) => sp._id === problem._id));
        
    // this for search bar
    const searchMatch =
      filters.search === "" ||
      problem.title.toLowerCase().includes(filters.search.toLowerCase());

    return difficultyMatch && tagMatch && statusMatch && searchMatch;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation Bar */}
      <nav className="navbar bg-neutral-900/80 backdrop-blur-lg border-b border-neutral-800 shadow-lg px-6 sticky top-0 z-50">
        <div className="flex-1">
          <NavLink
            to="/"
            className="text-2xl font-extrabold bg-gradient-to-r from-green-400 to-purple-500 bg-clip-text text-transparent"
          >
            EliteCode
          </NavLink>
        </div>
        <div className="flex-none gap-4">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              className="btn btn-ghost flex items-center gap-2 hover:bg-neutral-800"
            >
              <UserCircle className="h-6 w-6 text-green-400" />
              <span>{user?.firstName}</span>
            </div>
            <ul className="mt-3 p-2 shadow menu menu-sm dropdown-content bg-neutral-900 border border-neutral-800 rounded-xl w-52 text-sm">
              {user?.role === "admin" && (
                <li>
                  <NavLink to="/admin">⚡ Admin</NavLink>
                </li>
              )}
              <li>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-400 hover:text-red-300"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto p-6">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          <select
            className="select select-bordered bg-neutral-800 border-neutral-700 text-white"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="all">All Problems</option>
            <option value="solved">Solved Problems</option>
          </select>

          <select
            className="select select-bordered bg-neutral-800 border-neutral-700 text-white"
            value={filters.difficulty}
            onChange={(e) =>
              setFilters({ ...filters, difficulty: e.target.value })
            }
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            className="select select-bordered bg-neutral-800 border-neutral-700 text-white"
            value={filters.tag}
            onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
          >
            <option value="all">All Tags</option>
            <option value="array">Array</option>
            <option value="linkedList">Linked List</option>
            <option value="graph">Graph</option>
            <option value="dp">DP</option>
          </select>

          {/* 🔍 Search Bar */}
          <div className="relative flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search problems..."
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
              className="input input-bordered w-full bg-neutral-800 border-neutral-700 text-white pl-10"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          </div>
        </div>

        {/* 🚀 DSA Visualizer Banner */}
        <div className="mb-10 p-6 bg-gradient-to-r from-green-500 to-purple-600 rounded-2xl shadow-lg flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">
              🚀 Explore DSA Visualizer
            </h2>
            <p className="text-white/80">
              Visualize sorting, searching, trees, graphs & more
            </p>
          </div>
          <NavLink
            to="/visualizer"
            className="btn bg-white text-black font-bold px-6 py-2 rounded-xl shadow hover:bg-gray-200 transition"
          >
            Open Visualizer
          </NavLink>
        </div>

        {/* Problems List */}
        <div className="grid gap-4">
          {filteredProblems.map((problem) => (
            <div
              key={problem._id}
              className="card bg-neutral-900/70 border border-neutral-800 shadow-xl hover:scale-[1.02] transition-transform"
            >
              <div className="card-body">
                <div className="flex items-center justify-between">
                  <h2 className="card-title">
                    <NavLink
                      to={`/problem/${problem._id}`}
                      className="hover:text-green-400 transition-colors"
                    >
                      {problem.title}
                    </NavLink>
                  </h2>
                  {solvedProblems.some((sp) => sp._id === problem._id) && (
                    <div className="badge badge-success gap-2">✅ Solved</div>
                  )}
                </div>

                <div className="flex gap-2 mt-2">
                  <div
                    className={`badge ${getDifficultyBadgeColor(
                      problem.difficulty
                    )}`}
                  >
                    {problem.difficulty}
                  </div>
                  <div className="badge badge-info">{problem.tags}</div>
                </div>
              </div>
            </div>
          ))}
          {filteredProblems.length === 0 && (
            <p className="text-center text-gray-400">No problems found</p>
          )}
        </div>
      </div>
    </div>
  );
}

const getDifficultyBadgeColor = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case "easy":
      return "badge-success";
    case "medium":
      return "badge-warning";
    case "hard":
      return "badge-error";
    default:
      return "badge-neutral";
  }
};

export default Homepage;
