import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistImage from '../components/ui/BrutalistImage';
import { siteImages, projectCategories } from '../data/projects';

const About = () => {
    // Grab a few showcase images from different categories
    const showcaseImages = [
        projectCategories[0]?.projects[0]?.images[0],
        projectCategories[2]?.projects[2]?.images[0],
        projectCategories[3]?.projects[1]?.images[0],
    ].filter(Boolean);

    return (
        <div className="pb-0">
            {/* Hero Header */}
            <section className="relative min-h-[50vh] flex items-end overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={siteImages.aboutHeader}
                        alt="About Fazli Associates"
                        className="w-full h-full object-cover"
                        style={{ filter: 'grayscale(100%) contrast(1.2) brightness(0.35)' }}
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
                    <Text mono className="mb-4 text-brutal-red font-bold text-sm tracking-widest">ABOUT US</Text>
                    <Heading level={1} className="text-brutal-white">
                        Built On<br />Conviction.
                    </Heading>
                </div>
            </section>

            {/* Philosophy Section with image */}
            <section className="border-t-3 border-brutal-black">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center border-b-3 md:border-b-0 md:border-r-3 border-brutal-black">
                        <Text mono className="text-brutal-red font-bold text-xs tracking-widest mb-6">OUR PHILOSOPHY</Text>
                        <Heading level={2} className="mb-6">Design With Purpose</Heading>
                        <Text className="mb-4">
                            Founded by Ar. Fazli in 2005, the firm has grown from a solo practice in
                            Mangalore into one of the region's most recognized architectural studios.
                        </Text>
                        <Text className="mb-4">
                            The firm believes in "Honest Architecture" — structures that are true to
                            their materials, transparent in their construction, and responsive to their
                            environment. Every project begins with understanding context: the land,
                            the people, and the climate.
                        </Text>
                        <Text>
                            Our approach merges traditional craftsmanship with contemporary design
                            thinking, creating spaces that are not just built — they are inhabited.
                        </Text>
                    </div>
                    <div>
                        {showcaseImages[0] && (
                            <BrutalistImage
                                src={showcaseImages[0]}
                                alt="Fazli Associates Work"
                                variant="duotone"
                                overlay
                                aspectRatio=""
                                className="border-0 h-full min-h-[400px]"
                            />
                        )}
                    </div>
                </div>
            </section>

            {/* Showcase strip */}
            <section className="border-t-3 border-brutal-black">
                <div className="grid grid-cols-1 md:grid-cols-3">
                    {showcaseImages.map((img, i) => (
                        <div key={i} className="border-b-3 border-r-3 border-brutal-black">
                            <BrutalistImage
                                src={img}
                                alt={`Showcase ${i + 1}`}
                                variant={i === 1 ? 'duotone' : 'grayscale'}
                                overlay
                                aspectRatio="aspect-square"
                                className="border-0"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Affiliations & Experience */}
            <section className="border-t-3 border-brutal-black bg-brutal-black text-brutal-white">
                <div className="p-8 md:p-16 lg:p-24">
                    <Text mono className="text-brutal-red font-bold text-xs tracking-widest mb-6">CREDENTIALS</Text>
                    <Heading level={2} className="mb-8">Affiliations & Registrations</Heading>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            'Indian Institute of Architects (IIA)',
                            'Council of Architecture (COA)',
                            'Indian Green Building Council (IGBC)',
                            'Mangalore Chapter of IIA',
                        ].map((item, i) => (
                            <div key={i} className="border-3 border-brutal-white/20 p-6 hover:border-brutal-red transition-colors">
                                <Text mono className="text-brutal-red font-bold text-xs mb-2">{String(i + 1).padStart(2, '0')}</Text>
                                <Text className="font-bold uppercase tracking-wider">{item}</Text>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
