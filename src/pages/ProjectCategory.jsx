import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistImage from '../components/ui/BrutalistImage';
import { projectCategories } from '../data/projects';
import { ArrowLeft } from 'lucide-react';

const ProjectCategory = () => {
    const { categoryId } = useParams();
    const category = projectCategories.find((c) => c.id === categoryId);

    if (!category) {
        return (
            <div className="p-24 text-center">
                <Heading level={2}>Category Not Found</Heading>
                <Link to="/projects" className="text-brutal-red underline mt-4 inline-block">
                    ← Back to Projects
                </Link>
            </div>
        );
    }

    return (
        <div className="pb-0">
            {/* Category Header with full-width image */}
            <section className="relative min-h-[50vh] flex items-end overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={category.headerImage || category.projects[0]?.images[0]}
                        alt={category.name}
                        className="w-full h-full object-cover"
                        style={{ filter: 'grayscale(100%) contrast(1.3) brightness(0.35)' }}
                    />
                    <div
                        className="absolute inset-0 opacity-15"
                        style={{
                            backgroundImage:
                                'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                        }}
                    />
                </div>
                <div className="relative z-10 p-6 md:p-12 lg:p-24 w-full">
                    <Link to="/projects" className="inline-flex items-center gap-2 text-brutal-white/60 hover:text-brutal-red font-bold uppercase tracking-wider text-sm mb-6 transition-colors">
                        <ArrowLeft size={16} /> All Projects
                    </Link>
                    <Heading level={1} className="text-brutal-white">{category.name}</Heading>
                    <Text className="text-brutal-white/70 max-w-xl">{category.description}</Text>
                </div>
            </section>

            {/* Projects listing */}
            {category.projects.map((project, pIdx) => (
                <section key={pIdx} className="border-t-3 border-brutal-black">
                    {/* Project header */}
                    <div className="p-6 md:px-12 md:py-8 border-b-3 border-brutal-black flex flex-col md:flex-row md:items-end md:justify-between gap-2">
                        <div>
                            <Text mono className="text-brutal-red font-bold text-xs tracking-widest mb-1">
                                PROJECT {String(pIdx + 1).padStart(2, '0')}
                            </Text>
                            <Heading level={2} className="mb-0">{project.name}</Heading>
                        </div>
                        <Text mono className="uppercase tracking-widest text-sm opacity-60">{project.location}</Text>
                    </div>

                    {/* Asymmetric image grid */}
                    <div className={`grid grid-cols-1 ${project.images.length === 1 ? '' : project.images.length === 2 ? 'md:grid-cols-2' : project.images.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-4'}`}>
                        {project.images.map((img, iIdx) => {
                            // Make first image larger if 3+ images
                            const isLarge = iIdx === 0 && project.images.length >= 3;
                            return (
                                <div
                                    key={iIdx}
                                    className={`border-b-3 border-r-3 border-brutal-black ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}`}
                                >
                                    <BrutalistImage
                                        src={img}
                                        alt={`${project.name} ${iIdx + 1}`}
                                        variant={iIdx % 4 === 0 ? 'duotone' : 'grayscale'}
                                        overlay={iIdx === 0}
                                        aspectRatio={isLarge ? 'aspect-square' : 'aspect-video'}
                                        className="border-0"
                                    />
                                </div>
                            );
                        })}
                    </div>
                </section>
            ))}
        </div>
    );
};

export default ProjectCategory;
