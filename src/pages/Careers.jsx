import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistButton from '../components/ui/BrutalistButton';
import { Upload } from 'lucide-react';

const Careers = () => {
    return (
        <div className="container mx-auto px-6 py-24">
            <Heading level={1} className="mb-16 border-b-3 border-brutal-black pb-8">Careers</Heading>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                <div>
                    <Heading level={2} className="mb-6">Explore Opportunities</Heading>
                    <Text className="text-xl mb-8">
                        You have professional experience, you know what you’re capable of, and you’re ready for a fresh challenge.
                    </Text>
                    <div className="p-8 border-3 border-dashed border-brutal-black bg-brutal-gray/10 mb-8">
                        <Heading level={3} className="mb-4 text-brutal-dark-gray">Positions Available</Heading>
                        <ul className="list-disc pl-5 space-y-2 font-mono">
                            <li>Senior Architect (5+ Years Exp)</li>
                            <li>Interior Designer</li>
                            <li>Site Supervisor</li>
                        </ul>
                    </div>
                </div>

                <div className="bg-brutal-white border-3 border-brutal-black p-8 shadow-brutal relative">
                    <div className="absolute top-0 right-0 bg-brutal-red text-white font-mono px-4 py-1 transform translate-x-3 -translate-y-3 shadow-sm font-bold uppercase">
                        Apply Now
                    </div>
                    <form className="space-y-6">
                        <div>
                            <label className="block font-bold uppercase mb-2">Full Name</label>
                            <input type="text" className="w-full bg-transparent border-3 border-brutal-black p-3 font-mono focus:outline-none focus:ring-4 focus:ring-brutal-black/20" />
                        </div>
                        <div>
                            <label className="block font-bold uppercase mb-2">Email Address</label>
                            <input type="email" className="w-full bg-transparent border-3 border-brutal-black p-3 font-mono focus:outline-none focus:ring-4 focus:ring-brutal-black/20" />
                        </div>
                        <div>
                            <label className="block font-bold uppercase mb-2">Resume / Portfolio</label>
                            <div className="border-3 border-dashed border-brutal-black p-8 text-center hover:bg-brutal-gray/20 cursor-pointer transition-colors">
                                <Upload className="mx-auto mb-2" />
                                <Text mono className="text-sm">Click to upload PDF (Max 10MB)</Text>
                            </div>
                        </div>
                        <BrutalistButton className="w-full">Submit Application</BrutalistButton>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Careers;
