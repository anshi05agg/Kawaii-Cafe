import { Heart, Users, Award, Coffee } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { TiltCard } from "../components/TiltCard";
import { TeamMemberModal } from "../components/TeamMemberModal";

const teamMembers = [
  {
    name: "Anshika Aggarwal",
    role: "Frontend Developer",
    bio: "Crafts the visual experience users see and interact with in real time.\nFocusd on design, animations, and smooth user journeys.",
    image: "/images/team/anshika.jpg",
    experience: "2 Years",
    favoriteDrink: "Matcha Cloud Latte",
    contribution: "Landing Page/nDashboard/nProduct/Menu Page/nCart/Order Page/nProfile Page"
  }
];

export function About() {
  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-['Pacifico'] mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent pb-2 leading-relaxed">
              Our Story
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Welcome to Kawaii Café, where every visit feels like a warm hug and
              every treat is made with love. We're more than just a café – we're a
              haven of sweetness and comfort.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1641328697366-97cb23845100?w=800&q=80"
              alt="Café interior"
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-['Pacifico'] bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent pb-2 leading-relaxed">
              How It All Began
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Born from a passion for Japanese aesthetics and a love for artisanal
              baking, Kawaii Café opened its doors in 2020. Our founder, inspired
              by the cozy kissaten culture of Japan, dreamed of creating a space
              where people could escape the hustle of daily life.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, we blend traditional Japanese hospitality with modern café
              culture, serving handcrafted beverages and adorable treats that
              bring smiles to our guests' faces. Every item on our menu is
              carefully created to look as beautiful as it tastes.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-['Pacifico'] mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              What We Believe In
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our values guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-card rounded-3xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality First</h3>
              <p className="text-muted-foreground">
                We use only the finest ingredients and traditional techniques
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-3xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-muted-foreground">
                Building connections one cup at a time
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-3xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Excellence</h3>
              <p className="text-muted-foreground">
                Striving for perfection in every detail
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-3xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
                <Coffee className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Passion</h3>
              <p className="text-muted-foreground">
                Every creation is made with love and care
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-['Pacifico'] mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
            Meet Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The wonderful people behind your favorite treats
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onClick={() => setSelectedMember(member)}
              className="cursor-pointer"
            >
              <TiltCard>
                <div className="bg-card rounded-3xl overflow-hidden shadow-lg border border-border group h-full">
                  <div className="relative h-64 overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.6 }}
                      src={member.image}
                      alt={member.role}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors">{member.name}</h3>
                    <p className="text-primary mb-3 font-medium">{member.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-6">💝</div>
          <h2 className="text-4xl font-['Pacifico'] mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Come Visit Us!
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the warmth and sweetness of Kawaii Café for yourself. We
            can't wait to welcome you!
          </p>
        </div>
      </section>

      <TeamMemberModal 
        isOpen={!!selectedMember} 
        onClose={() => setSelectedMember(null)} 
        member={selectedMember} 
      />
    </div>
  );
}
