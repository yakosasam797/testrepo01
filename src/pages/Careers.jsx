import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistButton from '../components/ui/BrutalistButton';
import BrutalistImage from '../components/ui/BrutalistImage';
import { projectCategories } from '../data/projects';
import { Briefcase, Upload } from 'lucide-react';

const Careers = () => {
    const showcaseImg = projectCategories[4]?.projects[0]?.images[0];

    return (
        <div className="pb-0">
            {/* Header with image */}
            <section className="relative min-h-[40vh] flex items-end overflow-hidden border-b-3 border-brutal-black">
                <div className="absolute inset-0">
                    <img
                        src={showcaseImg}
                        alt="Careers at Fazli Associates"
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
                    <Text mono className="mb-4 text-brutal-red font-bold text-sm tracking-widest">JOIN US</Text>
                    <Heading level={1} className="text-brutal-white">Careers</Heading>
                </div>
            </section>

            {/* Info Section */}
            <section className="border-b-3 border-brutal-black">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-8 md:p-12 lg:p-16 border-b-3 md:border-b-0 md:border-r-3 border-brutal-black">
                        <Heading level={2} className="mb-6">
                            Explore Opportunities
                        </Heading>
                        <Text className="text-lg mb-6">
                            You have professional experience, you know what you're capable of,
                            and you're ready for a fresh challenge.
                        </Text>
                        <Text className="mb-8">
                            We are always looking for talented architects, interior designers,
                            and project managers who share our passion for honest design.
                            If you believe in architecture that serves both people and place,
                            we'd love to hear from you.
                        </Text>

                        <div className="space-y-4">
                            {[
                                'Junior Architect',
                                'Senior Architect',
                                'Interior Designer',
                                'Site Engineer',
                                'Intern – Architecture',
                            ].map((role, i) => (
                                <div key={i} className="flex items-center gap-3 p-4 border-3 border-brutal-black hover:bg-brutal-black hover:text-brutal-white transition-colors group">
                                    <Briefcase size={18} className="text-brutal-red group-hover:text-brutal-white flex-shrink-0" />
                                    <Text className="font-bold uppercase tracking-wider text-sm">{role}</Text>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Application Form */}
                    <div className="p-8 md:p-12 lg:p-16">
                        <Heading level={2} className="mb-8">Apply Now</Heading>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block font-bold uppercase tracking-wider text-sm mb-2">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full border-3 border-brutal-black p-3 bg-transparent font-body focus:outline-none focus:border-brutal-red transition-colors"
                                    placeholder="Your Full Name"
                                />
                            </div>
                            <div>
                                <label className="block font-bold uppercase tracking-wider text-sm mb-2">Email</label>
                                <input
                                    type="email"
                                    className="w-full border-3 border-brutal-black p-3 bg-transparent font-body focus:outline-none focus:border-brutal-red transition-colors"
                                    placeholder="your@email.com"
                                />
                            </div>
                            <div>
                                <label className="block font-bold uppercase tracking-wider text-sm mb-2">Position</label>
                                <select className="w-full border-3 border-brutal-black p-3 bg-transparent font-body focus:outline-none focus:border-brutal-red transition-colors">
                                    <option value="">Select Position</option>
                                    <option>Junior Architect</option>
                                    <option>Senior Architect</option>
                                    <option>Interior Designer</option>
                                    <option>Site Engineer</option>
                                    <option>Intern – Architecture</option>
                                </select>
                            </div>
                            <div>
                                <label className="block font-bold uppercase tracking-wider text-sm mb-2">Resume</label>
                                <div className="border-3 border-dashed border-brutal-black p-8 text-center hover:border-brutal-red transition-colors cursor-pointer">
                                    <Upload size={32} className="mx-auto mb-3 text-brutal-red" />
                                    <Text className="text-sm font-bold uppercase tracking-wider">Upload Resume</Text>
                                    <Text className="text-xs opacity-60 mt-1">PDF, DOC, or DOCX (max 5MB)</Text>
                                </div>
                            </div>
                            <div>
                                <label className="block font-bold uppercase tracking-wider text-sm mb-2">Cover Note</label>
                                <textarea
                                    rows={4}
                                    className="w-full border-3 border-brutal-black p-3 bg-transparent font-body focus:outline-none focus:border-brutal-red transition-colors resize-none"
                                    placeholder="Tell us why you want to join..."
                                />
                            </div>
                            <BrutalistButton variant="black" className="w-full">
                                Submit Application
                            </BrutalistButton>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Careers;
