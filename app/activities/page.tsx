"use client"
export default function Activities() {
    return (
        <div className="container mx-auto py-8">
            <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6">Photo Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <img src="/activities/images/activity-1.jpg" alt="Activity 1" className="w-full h-48 object-cover rounded-lg"/>
                    <img src="/activities/images/activity-2.jpg" alt="Activity 2" className="w-full h-48 object-cover rounded-lg"/>
                    <img src="/activities/images/activity-3.jpg" alt="Activity 3" className="w-full h-48 object-cover rounded-lg"/>
                    <img src="/activities/images/activity-4.jpg" alt="Activity 4" className="w-full h-48 object-cover rounded-lg"/>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
                    <img src="/activities/images/activity-5.jpg" alt="Activity 5" className="w-full h-48 object-cover rounded-lg"/>
                    <img src="/activities/images/activity-6.jpg" alt="Activity 6" className="w-full h-48 object-cover rounded-lg"/>
                    <img src="/activities/images/activity-7.jpg" alt="Activity 7" className="w-full h-48 object-cover rounded-lg"/>
                    <img src="/activities/images/activity-8.jpg" alt="Activity 8" className="w-full h-48 object-cover rounded-lg"/>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-6">Video Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <video src="/activities/videos/video-1.mp4" controls className="w-full h-80 rounded-lg"/>
                    <video src="/activities/videos/video-2.mp4" controls className="w-full h-80 rounded-lg"/>
                    <video src="/activities/videos/video-3.mp4" controls className="w-full h-80 rounded-lg"/>
                    <video src="/activities/videos/video-4.mp4" controls className="w-full h-80 rounded-lg"/>
                    <video src="/activities/videos/video-5.mp4" controls className="w-full h-80 rounded-lg"/>
                </div>
            </div>
        </div>
    );
}
