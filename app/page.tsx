"use client"

import {Instagram} from "lucide-react"

export default function Home() {

    return (
        <div className="bg-white">
                {/* Report Title Section */}
                <div className="w-full text-center py-8">
                    <h2 className="text-4xl font-bold">Report</h2>
                </div>

                <section className="rounded-md border bg-background p-4 leading-relaxed text-xl ml-12 mr-12 mb-12">
                    {/*<p className="text-center text-2xl font-bold"> Report on Community Engagement Project at Ramkund </p>*/}
                    <p className="mb-3">
                        The Community Engagement Project at Ramkund, Nashik, was conducted to
                        create awareness among local citizens and pilgrims about the importance of
                        cleanliness and environmental sustainability. Ramkund is a sacred place
                        where thousands of devotees visit daily, making it essential to maintain
                        hygiene and protect the sanctity of the site.
                    </p>
                    <p className="mb-3">
                        As part of our Community Engagement Programme (CEP), our group visited
                        Ramkund in Nashik to conduct a cleanliness awareness campaign. The goal
                        of this project was to spread awareness among the people about keeping
                        public and religious places clean, and to inspire them to take small actions for
                        a big change.
                    </p>
                    <p className="mb-3">
                        We gathered in college early in the morning and travelled together to
                        Ramkund. The moment we reached the ghat, we observed that many people
                        were gathered there for religious activities like bathing, puja, and offering
                        prayers. Unfortunately, we also noticed litter like plastic bags, bottles, and
                        food wrappers scattered around the area.
                    </p>
                    <p className="mb-3">
                        We began our activity by dividing ourselves into small teams. Some of us
                        started cleaning the surroundings, picking up plastic and other waste
                        materials. We wore gloves and masks and used waste collection bags.
                    </p>
                    <p className="mb-3">
                        At the same time, other team members engaged with the public by speaking
                        to local vendors, pilgrims, and residents.
                    </p>
                    <p className="mb-3">
                        We explained the importance of maintaining cleanliness, especially at a
                        sacred place like Ramkund, and how pollution affects both the environment
                        and people’s health. We also informed them about using dustbins, avoiding
                        plastic, and the need to keep the Godavari river clean.
                    </p>
                    <p className="mb-3">
                        To make the campaign more engaging, we carried handmade posters with
                        slogans like:
                    </p>
                    <p className="mb-3 font-bold">
                        "स्वच्छ रामकुंड, सुंदर नाशिक"
                    </p>
                    <p className="mb-3 font-bold">
                        "Clean Ghat, Clean City"
                    </p>
                    <p className="mb-3 font-bold">
                        "Don't Be Mean, Keep the Surroundings Clean"
                    </p>
                    <p className="mb-3">
                        We also distributed awareness pamphlets and encouraged children and
                        elderly people to join the movement. Many of them appreciated our efforts
                        and some even helped us during the cleanliness drive.
                    </p>
                    <p className="mb-3">
                        The local shopkeepers told us that although cleaning is done regularly,
                        people's habits need to change, and they were happy to see students taking
                        initiative.
                    </p>
                    <div className="flex items-center gap-2">
                        <Instagram className="h-6 w-6"/>
                        <span>Instagram handle:- </span>
                        <a href="https://www.instagram.com/_cleandhara"
                           className="text-blue-600 hover:text-blue-800"
                           target="_blank"
                           rel="noopener noreferrer">
                            _cleandhara
                        </a>
                    </div>
                </section>
        </div>
    )
}
