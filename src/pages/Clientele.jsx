import React from 'react';
import { Heading, Text } from '../components/ui/Typography';

const Clientele = () => {
    const clients = [
        "Abharan", "Abhin", "Albertsons", "Angel constructions",
        "BAFTE", "CHD Group", "Cila Advertisers", "Chat ZARA",
        "Denwood", "Designer Homes", "Lykora", "Manipal School"
    ];

    return (
        <div className="container mx-auto px-6 py-24">
            <Heading level={1} className="mb-16 border-b-3 border-brutal-black pb-8">Clientele</Heading>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t-3 border-l-3 border-brutal-black">
                {clients.map((client, index) => (
                    <div key={index} className="border-b-3 border-r-3 border-brutal-black p-12 hover:bg-brutal-black hover:text-brutal-white transition-all flex items-center justify-center min-h-[150px]">
                        <Heading level={3} className="text-center mb-0">{client}</Heading>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Clientele;
