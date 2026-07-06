"use client"

export default function MissionAndVision() {
    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold mb-4">Mission & Vision</h1>
                    <div className="relative w-full h-full mb-8">
                        <img
                            src="/mission-vision.jpeg"
                            alt="Mission and Vision"
                            className="w-full h-full"
                        />
                    </div>
                    <div className="space-y-6 text-lg text-left">
                        <section className="rounded-md border bg-background p-4 leading-relaxed text-2xl ml-12 mr-12 mb-12">
                            {/*<p className="text-center text-2xl font-bold"> Report on Community Engagement Project at Ramkund </p>*/}
                            <p className="mb-3">
                                As part of the community engagement project, a visit to Ramkund was
                                organized with the aim of spreading awareness about cleanliness and
                                hygiene. Ramkund, being a culturally and religiously significant place,
                                attracts many visitors, which often results in littering and pollution. The
                                initiative focused on educating people about the importance of keeping
                                such heritage sites clean and maintaining a healthy environment for all.
                            </p>
                            <p className="mb-3">
                                During the visit, awareness activities were carried out to encourage proper
                                waste disposal, reduction of plastic usage, and the collective responsibility
                                of the community in ensuring cleanliness. The program not only created
                                awareness among locals and visitors but also highlighted the role of active
                                participation in preserving both the beauty and sanctity of Ramkund. This
                                project served as a step toward building a cleaner, healthier, and more
                                responsible society.
                            </p>
                            <p className="mb-3">
                                The project also emphasized the role of active citizen participation in
                                creating a healthier and more welcoming space for the community as well
                                as for tourists. This engagement not only fostered environmental
                                responsibility but also strengthened social values of cooperation and care
                                for shared public spaces. The community engagement project at Ramkund
                                successfully fostered a sense of responsibility among participants and the
                                local community toward cleanliness and environmental care.
                            </p>
                            <p className="mb-3">
                                Such efforts contribute to safeguarding cultural heritage, improving
                                public health, and setting an example of collective action for sustainable
                                community development.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
