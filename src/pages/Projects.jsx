import React from 'react';
import { Link } from 'react-router-dom';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistImage from '../components/ui/BrutalistImage';
import { projectCategories } from '../data/projects';
import { ArrowRight } from 'lucide-react';

const Projects = () => {
    return (
        <div className="pb-0">
            {/* Page Header */}
            <section className="px-6 md:px-12 py-16 md:py-24 border-b-3 border-brutal-black">
                <Text mono className="mb-4 text-brutal-red font-bold text-sm tracking-widest">PORTFOLIO</Text>
                <Heading level={1}>Our Projects</Heading>
                <Text className="max-w-2xl text-lg">
                    From institutional landmarks to intimate private residences,
                    each project is a dialogue between vision and context.
                </Text>
            </section>

            {/* Category Grid — Asymmetric with images */}
            <section>
                {projectCategories.map((category, idx) => (
                    <Link
                        key={category.id}
                        to={`/projects/${category.id}`}
                        className="group block border-b-3 border-brutal-black"
                    >
                        <div className={`grid grid-cols-1 md:grid-cols-2 ${idx % 2 !== 0 ? 'md:direction-rtl' : ''}`}>
                            {/* Image side */}
                            <div className={`${idx % 2 !== 0 ? 'md:order-2' : ''}`}>
                                <BrutalistImage
                                    src={category.headerImage || category.projects[0]?.images[0]}
                                    alt={category.name}
                                    variant={idx % 3 === 0 ? 'duotone' : 'grayscale'}
                                    overlay
                                    aspectRatio="aspect-[3/2]"
                                    className="border-0 border-b-3 md:border-b-0"
                                />
                            </div>

                            {/* Text side */}
                            <div className={`p-8 md:p-16 flex flex-col justify-center ${idx % 2 !== 0 ? 'md:order-1 md:border-r-3' : 'md:border-l-3'} border-brutal-black group-hover:bg-brutal-black group-hover:text-brutal-white transition-colors`}>
                                <Text mono className="text-brutal-red font-bold text-xs tracking-widest mb-4">
                                    {String(idx + 1).padStart(2, '0')} / {String(projectCategories.length).padStart(2, '0')}
                                </Text>
                                <Heading level={2} className="mb-4">{category.name}</Heading>
                                <Text className="mb-6 opacity-80">{category.description}</Text>
                                <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-sm text-brutal-red">
                                    {category.projects.length} Projects
                                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </section>
        </div>
    );
};

export default Projects;
