import Link from "next/link"

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>
      <p className="text-muted-foreground mt-2">
        Welcome to RoadUNI.
      </p>
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="flex flex-col gap-5">
          {/* AI Assistant */}
          <div className="border-blue-200 border-2 h-55 bg-blue-100 p-5 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-medium">AI Assisstant</h1>
                <p className="text-lg mt-1">Today's smart tip</p>
              </div>
              <Link href="/dashboard/aiassistant" className="font-semibold text-blue-500 whitespace-nowrap">
                View all
              </Link>
            </div>

            <div className="border-blue-400 border-2 bg-blue-100 mt-4 p-4 rounded-lg">
              <div className="flex items-center gap-4">
                <div>"icon"</div>
                <div>
                  <h3>"advise"</h3>
                </div>
              </div>
            </div>
          </div>

          {/* My Roadmaps */}
          <div className="border-2 rounded-lg border-gray-200 bg-gray-100 p-5 min-h-[28rem]">
            <div className="flex justify-between items-start">
              <h1 className="font-medium text-2xl">
                My Roadmaps <br />
                <span className="font-normal text-xl">"number of active lessons" active</span>
              </h1>
              <Link className="text-blue-500 font-medium whitespace-nowrap" href="/dashboard/roadmap">
                View all
              </Link>
            </div>
            <div className="flex flex-col gap-2 mt-6">
              <div>"Lessons"</div>
              <div>"Lessons"</div>
              <div>"Lessons"</div>
              <div>"Lessons"</div>
              <div>"Lessons"</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {/* My Goals */}
          <div className="border-2 border-gray-200 rounded-lg bg-gray-100 p-5 min-h-[16rem]">
            <div className="flex justify-between items-start">
              <h1 className="text-2xl font-medium">
                My Goals <br />
                <span className="text-[20px] font-normal">"number of target" Target</span>
              </h1>
              <Link className="font-medium text-blue-500 whitespace-nowrap" href="/dashboard/mygoals">
                View all
              </Link>
            </div>
            <div className="flex flex-col gap-2 mt-6">
              <div>"goals"</div>
              <div>"goals"</div>
              <div>"goals"</div>
            </div>
          </div>

          {/* Learning */}
          <div className="border-2 border-gray-200 rounded-lg bg-gray-100 p-5 min-h-[12rem]">
            <div className="flex justify-between items-start">
              <h1 className="text-2xl font-medium">
                Learning <br />
                <span className="text-[20px] font-normal">Continue learning</span>
              </h1>
              <Link className="font-medium text-blue-500 whitespace-nowrap" href="/dashboard/learning">
                View all
              </Link>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <div>"lessons"</div>
              <div>"lessons"</div>
            </div>
          </div>

          {/* Saved */}
          <div className="border-2 border-gray-200 bg-gray-100 rounded-lg p-5 h-50">
            <div className="flex justify-between items-start">
              <h1 className="text-2xl font-medium">
                Saved <br />
                <span className="text-[20px] font-normal">"numbers of saves" Bookmarks</span>
              </h1>
              <Link className="font-medium text-blue-500 whitespace-nowrap" href="/dashboard/saved">
                View all
              </Link>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <div>"Saved"</div>
              <div>"Saved"</div>
              <div>"Saved"</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {/* Calendar */}
          <div className="border-2 border-gray-200 rounded-lg bg-gray-100 p-5 min-h-[16rem]">
            <div className="flex justify-between items-start">
              <h1 className="text-2xl font-medium">
                Calendar <br />
                <span className="text-[20px] font-normal">Upcoming Today & Tomorrow</span>
              </h1>
              <Link className="font-medium text-blue-500 whitespace-nowrap" href="/dashboard/calendar">
                View all
              </Link>
            </div>
            <div className="flex flex-col gap-2 mt-6">
              <div>"events"</div>
            </div>
          </div>

          {/* Progress */}
          <div className="border-2 border-gray-200 rounded-lg bg-gray-100 p-5 h-103">
            <div className="flex justify-between items-start">
              <h1 className="text-2xl font-medium">
                Progress <br />
                <span className="text-[20px] font-normal">This Week</span>
              </h1>
              <Link className="font-medium text-blue-500 whitespace-nowrap" href="/dashboard/progress">
                View all
              </Link>
            </div>
            <div className="mt-6">
              <div className="text-3xl font-semibold">"number of progress hours"</div>
              <div className="mt-4 text-sm text-gray-600">"chart"</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}