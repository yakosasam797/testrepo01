import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import { Box, Layers, Play, PenTool } from 'lucide-react';

const Services = () => {
    const services = [
        {
            title: "Architectural Consulting",
            icon: <Box size={48} />,
            description: "We provide comprehensive architectural consulting services, from initial concept to final execution. Our approach is rooted in a deep understanding of the site, context, and client requirements.",
            features: ["Concept Design", "Site Analysis", "Building Information Modeling (BIM)", "Sustainable Design"]
        },
        {
            title: "Interior Solutions",
            icon: <Layers size={48} />,
            description: "Our interior design solutions focus on creating spaces that are both functional and aesthetically pleasing. We pay close attention to materials, lighting, and textures to create unique environments.",
            features: ["Space Planning", "Material Selection", "Furniture Design", "Lighting Design"]
        },
        {
            title: "Project Management",
            icon: <Play size={48} />,
            description: "We offer end-to-end project management services to ensure that projects are delivered on time and within budget. Our team coordinates with all stakeholders to maintain quality and efficiency.",
            features: ["Cost Estimation", "Timeline Management", "Quality Control", "Vendor Coordination"]
        },
        {
            title: "Landscape Solutions",
            icon: <PenTool size={48} />,
            description: "We believe that landscape is an integral part of any architectural project. Our landscape solutions aim to create harmonious connections between the built and natural environments.",
            features: ["Site Planning", "Hardscape Design", "Planting Strategy", "Water Features"]
        }
    ];

    return (
        <div className="container mx-auto px-6 py-24">
            <Heading level={1} className="mb-16">Services</Heading>

            <div className="grid grid-cols-1 gap-0">
                {services.map((service, index) => (
                    <div key={index} className="group border-3 border-brutal-black border-b-0 last:border-b-3 p-8 md:p-12 hover:bg-brutal-black hover:text-brutal-white transition-all duration-300">
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="p-4 border-3 border-brutal-black bg-brutal-white text-brutal-black group-hover:bg-brutal-red group-hover:text-white transition-colors shrink-0">
                                {service.icon}
                            </div>
                            <div className="flex-grow">
                                <Heading level={2} className="mb-4">{service.title}</Heading>
                                <Text className="mb-8 max-w-2xl opacity-90 group-hover:opacity-100">{service.description}</Text>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {service.features.map((feature, fIdx) => (
                                        <div key={fIdx} className="flex items-center gap-2">
                                            <div className="w-2 h-2 bg-brutal-red group-hover:bg-brutal-white"></div>
                                            <Text mono className="mb-0 text-sm">{feature}</Text>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;
