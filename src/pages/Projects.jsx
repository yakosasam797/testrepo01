import React from 'react';
import { Heading } from '../components/ui/Typography';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projectsData } from '../data/projects';

const Projects = () => {
    return (
        <div className="container mx-auto px-6 py-24">
            <Heading level={1} className="mb-16 border-b-3 border-brutal-black pb-8">Projects</Heading>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {Object.entries(projectsData).map(([key, category]) => (
                    <Link
                        key={key}
                        to={`/projects/${key}`}
                        className="group block border-3 border-brutal-black p-12 hover:bg-brutal-black hover:text-brutal-white transition-all relative overflow-hidden"
                    >
                        <Heading level={2} className="mb-4 relative z-10">{category.title}</Heading>
                        <div className="flex justify-between items-end relative z-10">
                            <span className="font-mono text-sm opacity-70">{category.items.length} Projects</span>
                            <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0" />
                        </div>

                        {/* Hover decorative element */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brutal-red opacity-0 group-hover:opacity-10 transition-opacity rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Projects;
