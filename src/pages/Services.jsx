import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistImage from '../components/ui/BrutalistImage';
import { Box, Layers, Play, TreePine, CheckCircle } from 'lucide-react';
import { projectCategories } from '../data/projects';

const services = [
    {
        title: 'Architectural Consulting',
        icon: <Box size={48} />,
        description: 'Planning creative and innovative building design solutions across different typologies.',
        features: [
            'Conceptual Design & Master Planning',
            'Working Drawings & Construction Documents',
            'Site Analysis & Feasibility Studies',
            'Building Permits & Regulatory Approvals',
            '3D Visualization & Walk-throughs',
        ],
        image: projectCategories[0]?.projects[0]?.images[0],
    },
    {
        title: 'Interior Solutions',
        icon: <Layers size={48} />,
        description: 'Visualizing and realizing the interiors of buildings in designing with respect to space, form, light, color and texture.',
        features: [
            'Space Planning & Layout Design',
            'Material & Finish Selection',
            'Custom Furniture Design',
            'Lighting Design',
            'Color Consultancy',
        ],
        image: projectCategories[3]?.projects[0]?.images[0],
    },
    {
        title: 'Project Management',
        icon: <Play size={48} />,
        description: 'Planning, Organizing and efficient management of workflow processes at site.',
        features: [
            'Construction Supervision',
            'Budget & Cost Management',
            'Contractor Coordination',
            'Quality Assurance',
            'Timeline Management',
        ],
        image: projectCategories[1]?.projects[0]?.images[0],
    },
    {
        title: 'Landscape Solutions',
        icon: <TreePine size={48} />,
        description: 'Design of hard and soft landscape with emphasis on relation to context for Institutions and private residences.',
        features: [
            'Garden & Outdoor Space Design',
            'Hardscape & Softscape Planning',
            'Water Feature Design',
            'Sustainability & Native Planting',
            'Site Grading & Drainage',
        ],
        image: projectCategories[5]?.projects[0]?.images[0],
    },
];

const Services = () => {
    return (
        <div className="pb-0">
            {/* Page Header */}
            <section className="px-6 md:px-12 py-16 md:py-24 border-b-3 border-brutal-black">
                <Text mono className="mb-4 text-brutal-red font-bold text-sm tracking-widest">WHAT WE DO</Text>
                <Heading level={1}>Services</Heading>
                <Text className="max-w-2xl text-lg">
                    With more than a decade and a half behind us, our works speak for us.
                    Quality, class and reliability stand out every time.
                </Text>
            </section>

            {/* Services — alternating layout with images */}
            {services.map((service, idx) => (
                <section key={idx} className="border-b-3 border-brutal-black">
                    <div className={`grid grid-cols-1 md:grid-cols-2`}>
                        {/* Image */}
                        <div className={`${idx % 2 !== 0 ? 'md:order-2' : ''}`}>
                            <BrutalistImage
                                src={service.image}
                                alt={service.title}
                                variant={idx % 2 === 0 ? 'grayscale' : 'duotone'}
                                overlay
                                aspectRatio="aspect-[4/3]"
                                className="border-0 border-b-3 md:border-b-0 h-full min-h-[300px]"
                            />
                        </div>

                        {/* Content */}
                        <div className={`p-8 md:p-12 lg:p-16 flex flex-col justify-center ${idx % 2 !== 0 ? 'md:order-1 md:border-r-3' : 'md:border-l-3'} border-brutal-black`}>
                            <div className="text-brutal-red mb-6">{service.icon}</div>
                            <Text mono className="text-brutal-red font-bold text-xs tracking-widest mb-2">
                                {String(idx + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                            </Text>
                            <Heading level={2} className="mb-4">{service.title}</Heading>
                            <Text className="mb-6 text-lg">{service.description}</Text>

                            <div className="space-y-3">
                                {service.features.map((feature, fIdx) => (
                                    <div key={fIdx} className="flex items-start gap-3">
                                        <CheckCircle size={18} className="text-brutal-red mt-0.5 flex-shrink-0" />
                                        <Text className="text-sm">{feature}</Text>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            ))}

            {/* Stats */}
            <section className="bg-brutal-black text-brutal-white">
                <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="p-12 md:p-16 text-center border-b-3 md:border-b-0 md:border-r-3 border-brutal-white/20">
                        <div className="text-6xl md:text-8xl font-display text-brutal-red mb-2">15+</div>
                        <Text className="uppercase tracking-widest text-sm text-brutal-white/60">Years Of Experience</Text>
                    </div>
                    <div className="p-12 md:p-16 text-center border-b-3 md:border-b-0 md:border-r-3 border-brutal-white/20">
                        <div className="text-6xl md:text-8xl font-display text-brutal-red mb-2">50+</div>
                        <Text className="uppercase tracking-widest text-sm text-brutal-white/60">Successful Projects</Text>
                    </div>
                    <div className="p-12 md:p-16 text-center">
                        <div className="text-6xl md:text-8xl font-display text-brutal-red mb-2">100+</div>
                        <Text className="uppercase tracking-widest text-sm text-brutal-white/60">Happy Clients</Text>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
