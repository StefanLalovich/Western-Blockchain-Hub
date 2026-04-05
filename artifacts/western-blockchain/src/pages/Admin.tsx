import { useListApplications } from "@workspace/api-client-react";
import { Calendar, Mail, BookOpen, Users, DiscIcon as Discord } from "lucide-react";

export default function Admin() {
  const { data: applications, isLoading, isError } = useListApplications();

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#4F2683] flex items-center justify-center text-white font-bold text-sm">
              W
            </div>
            <span className="text-white/40 text-sm font-medium">Western Blockchain — Admin</span>
          </div>
          <h1 className="text-3xl font-bold">Membership Applications</h1>
          <p className="text-white/50 mt-1">
            {isLoading ? "Loading..." : `${applications?.length ?? 0} total application${(applications?.length ?? 0) !== 1 ? "s" : ""}`}
          </p>
        </div>

        {/* Content */}
        {isLoading && (
          <div className="flex items-center justify-center py-24 text-white/40">
            Loading applications...
          </div>
        )}

        {isError && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-red-400 text-center">
            Failed to load applications. Make sure the API server is running.
          </div>
        )}

        {!isLoading && !isError && applications?.length === 0 && (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-16 text-center">
            <Users className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/40 text-lg">No applications yet.</p>
            <p className="text-white/25 text-sm mt-2">When someone clicks "Join Us" on the website, their info will appear here.</p>
          </div>
        )}

        {!isLoading && !isError && applications && applications.length > 0 && (
          <div className="flex flex-col gap-4">
            {applications.map((app) => (
              <div
                key={app.id}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#4F2683]/50 transition-colors"
                data-testid={`application-card-${app.id}`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-[#4F2683]/30 border border-[#4F2683]/40 flex items-center justify-center text-[#FFC726] font-bold text-sm">
                        {app.fullName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{app.fullName}</h3>
                        <p className="text-[#4F2683] text-sm font-medium">{app.yearOfStudy} — {app.program}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-white/50 mb-4">
                      <span className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5" />
                        {app.email}
                      </span>
                      {app.discordHandle && (
                        <span className="flex items-center gap-1.5">
                          <Discord className="w-3.5 h-3.5" />
                          {app.discordHandle}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(app.createdAt).toLocaleDateString("en-CA", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <div className="bg-white/[0.03] border border-white/5 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-xs text-white/40 mb-2">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Why they want to join</span>
                      </div>
                      <p className="text-white/70 text-sm leading-relaxed">{app.whyJoin}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 pt-6 border-t border-white/10 text-center text-white/25 text-xs">
          Western Blockchain Admin Panel — <a href="/" className="hover:text-white/50 transition-colors">Back to site</a>
        </div>
      </div>
    </div>
  );
}
