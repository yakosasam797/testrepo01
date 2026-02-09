import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heading, Text } from '../components/ui/Typography';
import { projectsData } from '../data/projects';
import { ArrowLeft } from 'lucide-react';

const ProjectCategory = () => {
    const { categoryId } = useParams();
    const category = projectsData[categoryId];

    if (!category) {
        return <div className="p-24"><Heading level={2}>Category not found</Heading></div>;
    }

    return (
        <div className="container mx-auto px-6 py-24">
            <Link to="/projects" className="inline-flex items-center gap-2 mb-8 font-mono hover:text-brutal-red hover:underline decoration-2 underline-offset-4">
                <ArrowLeft size={16} /> Back to Projects
            </Link>

            <Heading level={1} className="mb-16 border-b-3 border-brutal-black pb-8">{category.title}</Heading>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t-3 border-l-3 border-brutal-black">
                {category.items.map((item, index) => (
                    <div key={index} className="border-b-3 border-r-3 border-brutal-black p-8 hover:bg-brutal-gray/10 transition-colors group aspect-video flex flex-col justify-between">
                        <Heading level={4} className="mb-4">{item}</Heading>
                        <div className="self-end opacity-0 group-hover:opacity-100 transition-opacity font-mono text-xs bg-brutal-black text-brutal-white px-2 py-1">
                            VIEW DETAIL
                        </div>
                        {/* Note: Original site link doesn't seem to go to detail pages for individual items easily from the scraped data provided, 
                mostly lists. I'll keep it as a list for now unless I have detail content. 
            */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectCategory;
