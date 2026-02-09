import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistImage from '../components/ui/BrutalistImage';
import { projectCategories } from '../data/projects';

const clients = [
    'Abharan', 'Abhin', 'Albertsons', 'Angel Constructions', 'BAFTE',
    'CHD Group', 'Cila Advertisers', 'Chaat Zara', 'Denwood', 'Designer Homes',
    'Lykora', 'Manipal School', 'Ryan International School', 'Riskonnect USA',
    'Sundaram Motors', 'Martinss Restaurant', 'Manmet Engineering', 'Touch Stone',
    'Fredrose Builders', 'Hat Hill Developers', 'Petmarc Group', 'Muller Nest',
    'PNM Dental College', "St. Philomena's College", 'Al Ehtiyati Trading',
    'Broadway Elite', 'Surathkal Apartments', 'Colaco Court',
    'Fiza Mall', 'Grace Pinto Foundation',
];

const Clientele = () => {
    // Grab a showcase image
    const showcaseImg = projectCategories[3]?.projects[5]?.images[0];

    return (
        <div className="pb-0">
            {/* Header */}
            <section className="relative min-h-[40vh] flex items-end overflow-hidden border-b-3 border-brutal-black">
                <div className="absolute inset-0">
                    <img
                        src={showcaseImg}
                        alt="Our Clients"
                        className="w-full h-full object-cover"
                        style={{ filter: 'grayscale(100%) contrast(1.3) brightness(0.3)' }}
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
                <div className="relative z-10 p-6 md:p-12 lg:p-24">
                    <Text mono className="mb-4 text-brutal-red font-bold text-sm tracking-widest">OUR PARTNERS</Text>
                    <Heading level={1} className="text-brutal-white">Clientele</Heading>
                </div>
            </section>

            {/* Client Grid */}
            <section className="p-6 md:p-12 lg:p-16">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0">
                    {clients.map((client, idx) => (
                        <div
                            key={idx}
                            className="border-3 border-brutal-black p-6 md:p-8 flex items-center justify-center text-center hover:bg-brutal-black hover:text-brutal-white transition-colors group -mt-[3px] -ml-[3px]"
                        >
                            <div>
                                <Text mono className="text-brutal-red font-bold text-[10px] tracking-widest mb-2 group-hover:text-brutal-red">
                                    {String(idx + 1).padStart(2, '0')}
                                </Text>
                                <Text className="font-bold uppercase tracking-wider text-sm">{client}</Text>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Clientele;
