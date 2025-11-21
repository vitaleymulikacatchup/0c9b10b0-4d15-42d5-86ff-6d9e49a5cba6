"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TagAbout from '@/components/sections/about/TagAbout';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, ChefHat, Clock, MessageCircle, Sparkles, Star, TrendingUp, Users, Utensils } from "lucide-react";

export default function SushiPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      showBlurBottom={false}
    >
      {/* Navigation */}
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Location", id: "contact" }
          ]}
          brandName="Fast Yam-Yam"
        />
      </div>

      {/* Hero Section */}
      <div id="hero" data-section="hero">
        <HeroSplit
          title="Fresh Sushi, Fast Delivery"
          description="Experience authentic Japanese cuisine at Fast Yam-Yam. From classic rolls to premium sashimi, we serve the freshest ingredients with lightning-fast service."
          tag="Now Open"
          tagIcon={Sparkles}
          buttons={[
            { text: "Order Now", href: "menu" },
            { text: "View Menu", href: "menu" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763715510812-u2pf5mt7.jpg"
          imageAlt="Delicious assorted sushi platter"
          imagePosition="right"
        />
      </div>

      {/* About Section */}
      <div id="about" data-section="about">
        <TagAbout
          tag="Our Story"
          description="At Fast Yam-Yam, we believe that exceptional sushi doesn't have to take forever. Our master chefs combine traditional Japanese techniques with modern efficiency, delivering restaurant-quality sushi in minutes, not hours. Every roll is crafted with the finest ingredients and served with the speed you deserve."
        />
      </div>

      {/* Menu Section */}
      <div id="menu" data-section="menu">
        <FeatureCardNine
          title="Our Signature Rolls"
          description="Discover our most popular sushi creations, made fresh daily"
          tag="Menu Highlights"
          tagIcon={ChefHat}
          textboxLayout="default"
          showStepNumbers={false}
          features={[
            {
              id: 1,
              title: "Dragon Roll Special",
              description: "Premium eel and cucumber topped with fresh avocado and our signature sauce. A customer favorite that delivers authentic Japanese flavors.",
              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763715511882-55ouk9b7.jpg",
                imageAlt: "Dragon roll sushi"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763715512906-xn5setq6.jpg",
                imageAlt: "Sushi preparation"
              }
            },
            {
              id: 2,
              title: "Salmon Lover's Dream",
              description: "Fresh Atlantic salmon sashimi with spicy mayo, cucumber, and tobiko. Perfect for salmon enthusiasts seeking premium quality.",
              phoneOne: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763715513892-v73d9wmq.jpg",
                imageAlt: "Salmon sushi roll"
              },
              phoneTwo: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763715514948-y2b62ztd.jpg",
                imageAlt: "Salmon nigiri"
              }
            }
          ]}
        />
      </div>

      {/* Pricing Section */}
      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Sushi Combos"
          description="Choose the perfect combination for your appetite"
          tag="Menu"
          tagIcon={Utensils}
          textboxLayout="default"
          animationType="slide-up"
          plans={[
            {
              id: "lunch-combo",
              badge: "Popular Choice",
              badgeIcon: Star,
              price: "$12.99",
              subtitle: "Perfect for lunch",
              buttons: [
                { text: "Order Now", href: "contact" },
                { text: "Customize", href: "contact" }
              ],
              features: [
                "6 pieces assorted sushi",
                "Miso soup included",
                "Fresh wasabi & ginger",
                "Free delivery over $20"
              ]
            },
            {
              id: "deluxe-combo",
              badge: "Best Value",
              badgeIcon: Award,
              price: "$24.99",
              subtitle: "Great for sharing",
              buttons: [
                { text: "Order Now", href: "contact" },
                { text: "View Details", href: "contact" }
              ],
              features: [
                "12 pieces premium sushi",
                "2 specialty rolls",
                "Edamame appetizer",
                "Priority preparation"
              ]
            },
            {
              id: "family-feast",
              badge: "Family Size",
              badgeIcon: Users,
              price: "$45.99",
              subtitle: "Feeds 3-4 people",
              buttons: [
                { text: "Order Now", href: "contact" },
                { text: "Party Orders", href: "contact" }
              ],
              features: [
                "24 pieces assorted sushi",
                "4 signature rolls",
                "Tempura selection",
                "Free delivery & setup"
              ]
            }
          ]}
        />
      </div>

      {/* Metrics Section */}
      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Why Choose Fast Yam-Yam"
          description="The numbers speak for themselves"
          tag="Our Promise"
          tagIcon={TrendingUp}
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          metrics={[
            {
              id: "1",
              icon: Clock,
              title: "Average Prep Time",
              value: "8 min"
            },
            {
              id: "2",
              icon: Star,
              title: "Customer Rating",
              value: "4.9/5"
            },
            {
              id: "3",
              icon: Users,
              title: "Happy Customers",
              value: "5000+"
            }
          ]}
        />
      </div>

      {/* Reviews Section */}
      <div id="reviews" data-section="reviews">
        <TestimonialCardThree
          title="What Our Customers Say"
          description="Real reviews from real sushi lovers"
          tag="Reviews"
          tagIcon={MessageCircle}
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah Chen",
              handle: "@sushi_lover_sc",
              testimonial: "Best sushi in town! Fast delivery and incredibly fresh. The dragon roll is absolutely amazing - you can taste the quality in every bite.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763715518004-bhpzq1t2.jpg",
              imageAlt: "Happy customer Sarah Chen"
            },
            {
              id: "2",
              name: "Mike Rodriguez",
              handle: "@mike_eats_good",
              testimonial: "I order from Fast Yam-Yam at least twice a week. Consistent quality, reasonable prices, and they actually deliver fast unlike other places.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763715518967-kziwvx83.jpg",
              imageAlt: "Satisfied customer Mike Rodriguez"
            },
            {
              id: "3",
              name: "Emily Johnson",
              handle: "@emily_foodie",
              testimonial: "The family combo is perfect for date night! Fresh ingredients, beautiful presentation, and the customer service is exceptional. Highly recommend!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763715519997-9t1fjrsa.jpg",
              imageAlt: "Happy couple Emily and partner"
            },
            {
              id: "4",
              name: "David Kim",
              handle: "@david_reviews",
              testimonial: "As a food blogger, I'm picky about sushi. Fast Yam-Yam exceeds expectations every time. Authentic flavors with modern convenience.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763715521007-n2q36not.jpg",
              imageAlt: "Food blogger David Kim"
            }
          ]}
        />
      </div>

      {/* Contact Section */}
      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Visit Us"
          title="Ready for Fresh Sushi?"
          description="Order online for pickup or delivery. Join our newsletter for exclusive deals and new menu updates delivered straight to your inbox."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763715522334-vh15176e.jpg"
          imageAlt="Fast Yam-Yam restaurant interior"
          mediaPosition="left"
          inputPlaceholder="Your email address"
          buttonText="Get Updates"
          termsText="Stay updated with our latest menu items and special offers. Unsubscribe anytime."
        />
      </div>

      {/* Footer Section */}
      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Fast Yam-Yam"
          copyrightText="© 2025 Fast Yam-Yam Sushi Bar"
          columns={[
            {
              title: "Menu",
              items: [
                { label: "Sushi Rolls", href: "menu" },
                { label: "Sashimi", href: "menu" },
                { label: "Combos", href: "menu" },
                { label: "Appetizers", href: "menu" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Chefs", href: "about" },
                { label: "Reviews", href: "reviews" },
                { label: "Careers", href: "contact" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Contact Us", href: "contact" },
                { label: "Order Help", href: "contact" },
                { label: "Delivery Info", href: "contact" },
                { label: "Catering", href: "contact" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}