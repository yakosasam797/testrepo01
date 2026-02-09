import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistButton from '../components/ui/BrutalistButton';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
    return (
        <div className="container mx-auto px-6 py-24">
            <Heading level={1} className="mb-16 border-b-3 border-brutal-black pb-8">Contact Us</Heading>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-12">
                    <div>
                        <Heading level={3} className="flex items-center gap-2 mb-4">
                            <MapPin className="text-brutal-red" /> Visit Us
                        </Heading>
                        <Text className="text-xl max-w-sm">
                            Door # – 23-9-632, ‘Vibuthi’ Near First Bridge, Jeppu, Mangalore – 575001
                        </Text>
                    </div>

                    <div>
                        <Heading level={3} className="flex items-center gap-2 mb-4">
                            <Phone className="text-brutal-red" /> Call Us
                        </Heading>
                        <Heading level={2} className="underline decoration-brutal-red decoration-4 underline-offset-4">
                            +91 824 241 9515
                        </Heading>
                    </div>

                    <div>
                        <Heading level={3} className="flex items-center gap-2 mb-4">
                            <Mail className="text-brutal-red" /> Email Us
                        </Heading>
                        <Text mono className="text-lg">studio@fazliassociates.in</Text>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-brutal-black p-8 text-brutal-white border-3 border-brutal-black shadow-brutal-white">
                    <Heading level={2} className="mb-6">Send a Message</Heading>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block font-bold uppercase mb-2 text-sm text-brutal-gray">Name</label>
                                <input type="text" className="w-full bg-brutal-dark-gray border-none p-3 font-mono text-white focus:ring-2 focus:ring-brutal-red" />
                            </div>
                            <div>
                                <label className="block font-bold uppercase mb-2 text-sm text-brutal-gray">Email</label>
                                <input type="email" className="w-full bg-brutal-dark-gray border-none p-3 font-mono text-white focus:ring-2 focus:ring-brutal-red" />
                            </div>
                        </div>
                        <div>
                            <label className="block font-bold uppercase mb-2 text-sm text-brutal-gray">Subject</label>
                            <input type="text" className="w-full bg-brutal-dark-gray border-none p-3 font-mono text-white focus:ring-2 focus:ring-brutal-red" />
                        </div>
                        <div>
                            <label className="block font-bold uppercase mb-2 text-sm text-brutal-gray">Message</label>
                            <textarea rows={4} className="w-full bg-brutal-dark-gray border-none p-3 font-mono text-white focus:ring-2 focus:ring-brutal-red"></textarea>
                        </div>
                        <BrutalistButton variant="white" className="w-full">Send Message</BrutalistButton>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
