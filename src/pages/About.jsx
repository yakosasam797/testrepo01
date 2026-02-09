import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import { Check } from 'lucide-react';

const About = () => {
    return (
        <div className="container mx-auto px-6 py-24">
            <Heading level={1} className="mb-12 border-b-3 border-brutal-black pb-8">About Us</Heading>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
                <div>
                    <Heading level={2} className="text-brutal-red mb-6">Since 2005</Heading>
                    <Text className="text-xl font-bold">
                        "A building, like a language, forms the foundation of culture."
                    </Text>
                </div>
                <div>
                    <Text>
                        From its inception in September 2005, Fazli Associates has always propounded the philosophy that a building, like a language, forms the foundation of a culture.
                        For more than a decade and a half, Fazli Associates has been successful in setting its imprint on the land with myriad architectural projects.
                    </Text>
                    <Text>
                        There is no simple formula for this success. We have always believed in the power of collaboration and the importance of understanding the unique context of each project.
                        Our team is dedicated to creating spaces that are not only functional but also inspiring.
                    </Text>
                </div>
            </div>

            <div className="bg-brutal-black text-brutal-white p-12 border-3 border-brutal-black shadow-brutal mx-4 md:mx-0">
                <Heading level={2} className="mb-8 border-b-2 border-brutal-white pb-4 inline-block">Affiliations</Heading>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-start gap-4">
                        <Check className="text-brutal-red shrink-0" size={24} />
                        <div>
                            <Heading level={4} className="mb-1">Registered Architect</Heading>
                            <Text mono className="text-sm opacity-70">Council of Architecture, New Delhi</Text>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Check className="text-brutal-red shrink-0" size={24} />
                        <div>
                            <Heading level={4} className="mb-1">Associate Member</Heading>
                            <Text mono className="text-sm opacity-70">Indian Institute of Architects (IIA)</Text>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Check className="text-brutal-red shrink-0" size={24} />
                        <div>
                            <Heading level={4} className="mb-1">Member</Heading>
                            <Text mono className="text-sm opacity-70">Canara Organization for Development & Peace (CODP)</Text>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Check className="text-brutal-red shrink-0" size={24} />
                        <div>
                            <Heading level={4} className="mb-1">Member</Heading>
                            <Text mono className="text-sm opacity-70">Mangalore Association of Builders & Developers</Text>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
