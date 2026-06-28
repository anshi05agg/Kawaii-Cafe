import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { Coffee, Star, Heart } from "lucide-react";

interface TeamMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: {
    name: string;
    role: string;
    bio: string;
    image: string;
    funFact?: string;
    favoriteDrink?: string;
    experience?: string;
    contribution?: string;
  } | null;
}

export function TeamMemberModal({ isOpen, onClose, member }: TeamMemberModalProps) {
  if (!member) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card border-none shadow-2xl overflow-hidden p-0">
        <div className="grid md:grid-cols-2 h-full">
          {/* Image Section */}
          <div className="relative h-64 md:h-auto">
            <motion.img 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              src={member.image} 
              alt={member.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 md:hidden">
              <div className="text-white">
                <h2 className="text-2xl font-bold">{member.name}</h2>
                <p className="opacity-90">{member.role}</p>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="p-8 flex flex-col justify-center bg-card/50 backdrop-blur-sm">
            <DialogHeader className="mb-6 hidden md:block">
              <DialogTitle className="text-3xl font-['Pacifico'] text-foreground mb-1 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {member.name}
              </DialogTitle>
              <p className="text-lg font-medium text-muted-foreground">{member.role}</p>
            </DialogHeader>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2 text-foreground/80">
                  <Star className="w-4 h-4 text-accent" />
                  About
                </h4>
                <DialogDescription className="text-base leading-relaxed">
                  {member.bio}
                </DialogDescription>
              </div>

              {member.experience && (
                <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                  <h4 className="font-semibold mb-1 text-sm text-primary flex items-center gap-2">
                    <Heart className="w-3 h-3" /> Experience
                  </h4>
                  <p className="text-sm text-muted-foreground">{member.experience}</p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4">
                {member.favoriteDrink && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-secondary/20 rounded-full">
                      <Coffee className="w-4 h-4 text-secondary-foreground" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Favorite Drink</p>
                      <p className="font-medium">{member.favoriteDrink}</p>
                    </div>
                  </div>
                )}
                
                {member.funFact && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-accent/20 rounded-full">
                      <Star className="w-4 h-4 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Fun Fact</p>
                      <p className="font-medium">{member.funFact}</p>
                    </div>
                  </div>
                )}

                {member.contribution && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/20 rounded-full">
                      <Star className="w-4 h-4 text-primary" />
                    </div>
                    <div className="w-full">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Key Contributions</p>
                      <div className="flex flex-wrap gap-2">
                        {member.contribution.split("/n").map((item, index) => (
                          <span 
                            key={index} 
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                          >
                            {item.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
