import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistButton from '../components/ui/BrutalistButton';
import { ArrowRight, Box, Layers, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="space-y-24 pb-24">
            {/* Hero Section */}
            <section className="min-h-[80vh] flex flex-col justify-center px-6 border-b-3 border-brutal-black relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-brutal-gray/20 -skew-x-12 border-l-3 border-brutal-black hidden md:block"></div>

                <div className="relative z-10 max-w-4xl">
                    <Text mono className="mb-4 text-brutal-red font-bold">EST. 2005 / ARCHITECTURE & DESIGN</Text>
                    <Heading level={1}>
                        Architecture should speak of its<br className="hidden md:block" /> time and place.
                    </Heading>
                    <Text className="text-xl max-w-2xl mb-8">
                        "But yearn for timelessness." — Frank Gehry. <br />
                        Fazli Associates has been setting its imprint on the land with myriad architectural projects for over 15 years.
                    </Text>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/projects">
                            <BrutalistButton variant="black">View Projects <ArrowRight className="inline ml-2" /></BrutalistButton>
                        </Link>
                        <Link to="/contact">
                            <BrutalistButton>Contact Studio</BrutalistButton>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services Summary */}
            <section className="px-6 container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { title: "Architectural Consulting", icon: <Box size={40} />, desc: "Comprehensive design solutions tailored to context." },
                        { title: "Interior Solutions", icon: <Layers size={40} />, desc: "Crafting spaces that resonate with identity." },
                        { title: "Project Management", icon: <Play size={40} />, desc: "End-to-end oversight ensuring precision execution." },
                        { title: "Landscape Solutions", icon: <Box size={40} />, desc: "Harmonizing built environments with nature." }
                    ].map((service, index) => (
                        <div key={index} className="border-3 border-brutal-black p-8 hover:bg-brutal-black hover:text-brutal-white transition-colors group">
                            <div className="mb-6 text-brutal-red group-hover:text-brutal-white transition-colors">{service.icon}</div>
                            <Heading level={3} className="mb-4">{service.title}</Heading>
                            <Text className="text-sm opacity-80">{service.desc}</Text>
                        </div>
                    ))}
                </div>
            </section>

            {/* Project Categories Preview */}
            <section className="border-y-3 border-brutal-black">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-12 md:p-24 border-b-3 md:border-b-0 md:border-r-3 border-brutal-black bg-brutal-black text-brutal-white flex flex-col justify-center">
                        <Heading level={2}>15 Years<br />50+ Projects</Heading>
                        <Text className="mb-8">From institutional landmarks to private residences, our portfolio spans diverse scales and typologies.</Text>
                        <Link to="/about">
                            <BrutalistButton variant="white">Our Journey</BrutalistButton>
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2">
                        {[
                            { name: "Institutional", link: "/projects/institutional" },
                            { name: "Apartments", link: "/projects/apartments" },
                            { name: "Residences", link: "/projects/residences" },
                            { name: "Interiors", link: "/projects/interiors" },
                        ].map((cat, idx) => (
                            <Link key={idx} to={cat.link} className="border-b-3 border-r-3 border-brutal-black p-8 flex items-end min-h-[200px] hover:bg-brutal-red hover:text-white transition-colors relative overflow-hidden group">
                                <Heading level={3} className="relative z-10">{cat.name}</Heading>
                                <ArrowRight className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity" size={32} />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
