import React from 'react';
import { Heading, Text } from '../components/ui/Typography';
import BrutalistButton from '../components/ui/BrutalistButton';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pb-0">
            {/* Header */}
            <section className="px-6 md:px-12 py-16 md:py-24 border-b-3 border-brutal-black">
                <Text mono className="mb-4 text-brutal-red font-bold text-sm tracking-widest">GET IN TOUCH</Text>
                <Heading level={1}>Contact Us</Heading>
                <Text className="max-w-2xl text-lg">
                    Feel free to contact us if you have any queries.
                    We will get back to you as soon as possible!
                </Text>
            </section>

            {/* Contact Info + Form */}
            <section className="border-b-3 border-brutal-black">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Info Side */}
                    <div className="p-8 md:p-12 lg:p-16 border-b-3 md:border-b-0 md:border-r-3 border-brutal-black bg-brutal-black text-brutal-white">
                        <Heading level={2} className="mb-8 text-brutal-white">Studio</Heading>

                        <div className="space-y-8">
                            <div className="flex gap-4 items-start">
                                <MapPin className="text-brutal-red flex-shrink-0 mt-1" size={24} />
                                <div>
                                    <Text className="font-bold uppercase tracking-wider text-sm mb-1 text-brutal-white">Address</Text>
                                    <Text className="text-brutal-white/70">
                                        Door # – 23-9-632, 'Vibuthi'<br />
                                        Near First Bridge, Jeppu,<br />
                                        Mangalore – 575001
                                    </Text>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <Phone className="text-brutal-red flex-shrink-0 mt-1" size={24} />
                                <div>
                                    <Text className="font-bold uppercase tracking-wider text-sm mb-1 text-brutal-white">Phone</Text>
                                    <Text className="text-brutal-white/70">+91 824 241 9515</Text>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <Mail className="text-brutal-red flex-shrink-0 mt-1" size={24} />
                                <div>
                                    <Text className="font-bold uppercase tracking-wider text-sm mb-1 text-brutal-white">Email</Text>
                                    <Text className="text-brutal-white/70">studio@fazliassociates.in</Text>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <Clock className="text-brutal-red flex-shrink-0 mt-1" size={24} />
                                <div>
                                    <Text className="font-bold uppercase tracking-wider text-sm mb-1 text-brutal-white">Hours</Text>
                                    <Text className="text-brutal-white/70">Mon – Sat: 9:00 AM – 6:00 PM</Text>
                                </div>
                            </div>
                        </div>

                        {/* Social links */}
                        <div className="mt-12 pt-8 border-t-3 border-brutal-white/20">
                            <Text className="font-bold uppercase tracking-wider text-sm mb-4 text-brutal-white">Follow Us</Text>
                            <div className="flex gap-4">
                                <a href="https://www.linkedin.com/in/fazli-k-p-6457751b6" target="_blank" rel="noopener noreferrer"
                                    className="px-4 py-2 border-3 border-brutal-white/30 font-bold uppercase tracking-wider text-sm hover:bg-brutal-red hover:border-brutal-red transition-colors">
                                    LinkedIn
                                </a>
                                <a href="https://www.instagram.com/fazli_associates/" target="_blank" rel="noopener noreferrer"
                                    className="px-4 py-2 border-3 border-brutal-white/30 font-bold uppercase tracking-wider text-sm hover:bg-brutal-red hover:border-brutal-red transition-colors">
                                    Instagram
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="p-8 md:p-12 lg:p-16">
                        <Heading level={2} className="mb-8">Send a Message</Heading>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block font-bold uppercase tracking-wider text-sm mb-2">Name</label>
                                <input
                                    type="text"
                                    className="w-full border-3 border-brutal-black p-3 bg-transparent font-body focus:outline-none focus:border-brutal-red transition-colors"
                                    placeholder="Your Name"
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
                                <label className="block font-bold uppercase tracking-wider text-sm mb-2">Phone</label>
                                <input
                                    type="tel"
                                    className="w-full border-3 border-brutal-black p-3 bg-transparent font-body focus:outline-none focus:border-brutal-red transition-colors"
                                    placeholder="+91 XXXXX XXXXX"
                                />
                            </div>
                            <div>
                                <label className="block font-bold uppercase tracking-wider text-sm mb-2">Message</label>
                                <textarea
                                    rows={5}
                                    className="w-full border-3 border-brutal-black p-3 bg-transparent font-body focus:outline-none focus:border-brutal-red transition-colors resize-none"
                                    placeholder="Tell us about your project..."
                                />
                            </div>
                            <BrutalistButton variant="black" className="w-full">
                                Send Message
                            </BrutalistButton>
                        </form>
                    </div>
                </div>
            </section>

            {/* Map placeholder */}
            <section className="bg-brutal-black text-brutal-white p-12 md:p-16 text-center border-b-3 border-brutal-black">
                <Text mono className="text-brutal-red font-bold text-xs tracking-widest mb-4">LOCATION</Text>
                <Heading level={3} className="text-brutal-white/60">
                    Near First Bridge, Jeppu, Mangalore – 575001
                </Heading>
            </section>
        </div>
    );
};

export default Contact;
