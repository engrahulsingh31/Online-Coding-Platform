import { Plus, Edit, Trash2, Video, ShieldCheck } from "lucide-react";
import { NavLink } from "react-router-dom";
import Navbar from "../Components/Navbar";

function Admin() {
  const adminOptions = [
    {
      id: "create",
      title: "Create Problem",
      description: "Author a new DSA problem with multi-language templates, test suites, and reference solutions.",
      icon: Plus,
      btnClass: "bg-emerald-600 hover:bg-emerald-500 text-white",
      iconClass: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
      route: "/admin/create",
    },
    {
      id: "update",
      title: "Update Problem",
      description: "Edit descriptions, difficulty, topic tags, test cases, or reference solutions.",
      icon: Edit,
      btnClass: "bg-amber-600 hover:bg-amber-500 text-white",
      iconClass: "bg-amber-500/15 text-amber-400 border-amber-500/30",
      route: "/admin/update",
    },
    {
      id: "delete",
      title: "Delete Problems",
      description: "Remove outdated problems and clean up associated submissions and videos.",
      icon: Trash2,
      btnClass: "bg-rose-600 hover:bg-rose-500 text-white",
      iconClass: "bg-rose-500/15 text-rose-400 border-rose-500/30",
      route: "/admin/delete",
    },
    {
      id: "video",
      title: "Video Editorials",
      description: "Upload HD solution videos directly to Cloudinary or manage existing video editorials.",
      icon: Video,
      btnClass: "bg-indigo-600 hover:bg-indigo-500 text-white",
      iconClass: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
      route: "/admin/video",
    },
  ];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" /> Administrator Console
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Platform Content Management
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Create, validate, update, and manage coding challenges and HD video editorials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {adminOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <div
                key={option.id}
                className="rounded-2xl border border-white/10 bg-[#111827]/90 p-7 flex flex-col justify-between hover:border-indigo-500/40 transition-all shadow-xl"
              >
                <div className="space-y-4">
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center ${option.iconClass}`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">{option.title}</h2>
                    <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                </div>
                <div className="pt-6">
                  <NavLink
                    to={option.route}
                    className={`btn btn-sm h-10 px-5 rounded-xl border-0 font-semibold ${option.btnClass}`}
                  >
                    Open {option.title}
                  </NavLink>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default Admin;
