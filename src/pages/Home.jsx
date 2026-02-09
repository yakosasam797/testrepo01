import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistButton from '../components/ui/BrutalistButton';
import BrutalistImage from '../components/ui/BrutalistImage';
import { ArrowRight, Box, Layers, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectCategories, siteImages } from '../data/projects';

const Home = () => {
    // Pick a hero image from a project
    const heroImg = projectCategories[0]?.headerImage;
    // Pick featured projects (one from each category)
    const featured = projectCategories.slice(0, 4).map(cat => ({
        ...cat,
        thumb: cat.projects[0]?.images[0],
    }));

    return (
        <div className="space-y-0 pb-0">
            {/* Hero Section */}
            <section className="min-h-[90vh] flex flex-col justify-end relative overflow-hidden">
                {/* Hero background image */}
                <div className="absolute inset-0">
                    <img
                        src={heroImg}
                        alt="Fazli Associates Architecture"
                        className="w-full h-full object-cover"
                        style={{ filter: 'grayscale(100%) contrast(1.3) brightness(0.4)' }}
                    />
                    {/* Grid overlay on hero */}
                    <div
                        className="absolute inset-0 opacity-15"
                        style={{
                            backgroundImage:
                                'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                        }}
                    />
                </div>

                <div className="relative z-10 p-6 md:p-12 lg:p-24">
                    <Text mono className="mb-4 text-brutal-red font-bold text-sm tracking-widest">
                        EST. 2005 / ARCHITECTURE & DESIGN
                    </Text>
                    <Heading level={1} className="text-brutal-white mb-6 leading-none">
                        Architecture<br className="hidden md:block" />
                        should speak<br className="hidden md:block" />
                        of its time.
                    </Heading>
                    <Text className="text-xl max-w-2xl mb-8 text-brutal-white/80">
                        Fazli Associates has been setting its imprint on the land with myriad architectural projects for over 15 years.
                    </Text>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/projects">
                            <BrutalistButton variant="red">
                                View Projects <ArrowRight className="inline ml-2" size={18} />
                            </BrutalistButton>
                        </Link>
                        <Link to="/contact">
                            <BrutalistButton variant="white">Contact Studio</BrutalistButton>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services Summary */}
            <section className="border-t-3 border-brutal-black">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                    {[
                        { title: 'Architectural Consulting', icon: <Box size={40} />, desc: 'Comprehensive design solutions tailored to context.' },
                        { title: 'Interior Solutions', icon: <Layers size={40} />, desc: 'Crafting spaces that resonate with identity.' },
                        { title: 'Project Management', icon: <Play size={40} />, desc: 'End-to-end oversight ensuring precision execution.' },
                        { title: 'Landscape Solutions', icon: <Box size={40} />, desc: 'Harmonizing built environments with nature.' },
                    ].map((service, index) => (
                        <div
                            key={index}
                            className="border-b-3 border-r-3 border-brutal-black p-8 lg:p-10 hover:bg-brutal-black hover:text-brutal-white transition-colors group"
                        >
                            <div className="mb-6 text-brutal-red group-hover:text-brutal-white transition-colors">{service.icon}</div>
                            <Heading level={3} className="mb-4">{service.title}</Heading>
                            <Text className="text-sm opacity-80">{service.desc}</Text>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Projects Grid — Asymmetric layout with images */}
            <section className="border-t-3 border-brutal-black">
                <div className="p-6 md:p-12 border-b-3 border-brutal-black">
                    <div className="flex justify-between items-end">
                        <Heading level={2}>Selected Work</Heading>
                        <Link to="/projects" className="font-bold uppercase tracking-wider hover:text-brutal-red transition-colors hidden md:block">
                            All Projects →
                        </Link>
                    </div>
                </div>

                {/* Asymmetric image grid */}
                <div className="grid grid-cols-1 md:grid-cols-3">
                    {/* Large left image */}
                    <div className="md:col-span-2 border-b-3 md:border-r-3 border-brutal-black">
                        <Link to={`/projects/${featured[0]?.id}`} className="block group relative overflow-hidden">
                            <BrutalistImage
                                src={featured[0]?.thumb}
                                alt={featured[0]?.name}
                                variant="grayscale"
                                overlay
                                aspectRatio="aspect-[4/3]"
                                className="border-0"
                            >
                                <Heading level={3} className="text-brutal-white mb-1">{featured[0]?.name}</Heading>
                                <Text className="text-brutal-white/70 text-sm">{featured[0]?.description}</Text>
                            </BrutalistImage>
                        </Link>
                    </div>

                    {/* Stacked right images */}
                    <div className="flex flex-col">
                        {featured.slice(1, 3).map((cat, idx) => (
                            <Link key={idx} to={`/projects/${cat.id}`} className="block border-b-3 border-brutal-black flex-1">
                                <BrutalistImage
                                    src={cat.thumb}
                                    alt={cat.name}
                                    variant={idx === 0 ? 'duotone' : 'grayscale'}
                                    overlay
                                    aspectRatio=""
                                    className="border-0 h-full"
                                >
                                    <Heading level={4} className="text-brutal-white">{cat.name}</Heading>
                                </BrutalistImage>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Bottom row — two equal images */}
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {featured.slice(2, 4).map((cat, idx) => (
                        <Link key={idx} to={`/projects/${cat.id}`} className={`block border-b-3 ${idx === 0 ? 'md:border-r-3' : ''} border-brutal-black`}>
                            <BrutalistImage
                                src={cat.thumb}
                                alt={cat.name}
                                variant="grayscale"
                                overlay
                                aspectRatio="aspect-video"
                                className="border-0"
                            >
                                <Heading level={3} className="text-brutal-white mb-1">{cat.name}</Heading>
                                <Text className="text-brutal-white/70 text-sm">{cat.description}</Text>
                            </BrutalistImage>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Stats Band */}
            <section className="bg-brutal-black text-brutal-white border-t-3 border-brutal-black">
                <div className="grid grid-cols-2 md:grid-cols-4">
                    {[
                        { num: '15+', label: 'Years' },
                        { num: '50+', label: 'Projects' },
                        { num: '6', label: 'Categories' },
                        { num: '100+', label: 'Clients' },
                    ].map((stat, i) => (
                        <div key={i} className="border-b-3 border-r-3 border-brutal-white/20 p-8 md:p-12 text-center">
                            <div className="text-5xl md:text-7xl font-display text-brutal-red mb-2">{stat.num}</div>
                            <Text className="uppercase tracking-widest text-sm text-brutal-white/60">{stat.label}</Text>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
