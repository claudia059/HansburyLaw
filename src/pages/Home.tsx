import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Scale, Shield, Gavel, Users, Award, Clock, LucideHome } from "lucide-react";
import HeroBG from "../img/images/img_bg_1.jpg";
import WhoWeAreImg from "../img/images/video.jpg";
import getstartedImg from "../img/images/img_bg_2.jpg";
import SmithHansburyesq from "../img/images/user-2.jpg";
import SamuelCorbin from "../img/images/user-3.jpg";
import LilyBain from "../img/images/user-4.jpg";
import PeterRobinson from "../img/images/user-5.jpg";
import MohammedSaad from "../img/images/user-6.jpg";
import { url } from "inspector/promises";


const Home = () => {
  const practiceAreas = [
    {
      icon: Scale,
      title: "Family Law",
      description:
        "Divorce, custody, adoption, and family legal matters handled with care and expertise.",
      link: "/services/family-law",
    },
    {
      icon: Shield,
      title: "Criminal Defense",
      description:
        "Aggressive defense for criminal charges with a proven track record of success.",
      link: "/services/criminal-defense",
    },
    {
      icon: Gavel,
      title: "Business Law",
      description:
        "Corporate legal services, contracts, and business formation guidance.",
      link: "/services/business-law",
    },
    {
      icon: LucideHome,
      title: "Real Estate Law",
      description:
        "Compassionate representation for real estate transactions and disputes.",
      link: "/services/real-estate-law",
    },
    {
      icon: Users,
      title: "Personal Injury",
      description:
        "Dedicated advocacy for personal injury claims and compensation.",
      link: "/services/personal-injury",
    },
    {
      icon: Award,
      title: "Insurance Law",
      description:
        "Comprehensive insurance law services to protect your interests.",
      link: "/services/insurance-law",
    }
  ];

  const stats = [
    { icon: Users, number: "339+", label: "Qualified Lawyer" },
    { icon: LucideHome, number: "2189+", label: "Trusted Clients" },
    { icon: Award, number: "3653+", label: "Honor & Awards" },
    { icon: Users, number: "500+", label: "Cases Won" },
    { icon: Clock, number: "24/7", label: "Emergency Support" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 0, 0, 1) 19%, rgba(27, 7, 56, 1) 65%, rgba(254, 188, 56, 0.74) 100%)",
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url(${HeroBG})`,
          }}
        />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 animate-fade-in">
            Your ultimate  <span className="text-law-gold">law & </span> legal Solution.
          </h1>
          <p className="text-l mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in">
            We help to solve business law solutions with our expert legal team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Link to="mailto:contact@hansburychambers.com"
              className="bg-law-gold hover:bg-law-gold/90 text-royal-blue font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:shadow-xl "
            >
              Make an Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16" style={{ backgroundColor: "#D4AE36" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100} // optional staggered delay
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-royal-blue rounded-full flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-law-gold" />
                  </div>
                </div>
                <h3 className="text-4xl font-bold text-royal-blue mb-2">
                  {stat.number}
                </h3>
                <p className="text-gray-700 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we are Section */}
      <section className="py-20 bg-white" id="aboutus">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-4xl font-serif font-bold text-royal-blue">
                30 Years of experienced serving a high quality services
              </h2>
              <p className="text-l text-gray-600 leading-relaxed">
                We are a team of dedicated legal professionals committed to providing exceptional legal services. With years of experience and a passion for justice, we strive to achieve the best outcomes for our clients. Our firm is built on a foundation of integrity, expertise, and personalized attention, ensuring that every client receives the support and guidance they deserve. Whether you are facing a complex legal issue or simply need advice, we are here to help you navigate the legal landscape with confidence and clarity. 

              </p>
              <p className="text-l text-gray-600 leading-relaxed">
                We thrive successfully banking on our topnotch expertise in corporate / commercial law, arbitration and other alternative dispute resolution, oil and gas and expansive real estate / property law practice.
              </p>
              <br />
              <Link to="mailto:contact@hansburychambers.com" 
                className="bg-law-gold  hover:bg-law-gold/90 text-royal-blue font-semibold px-8 py-4"
              >
                Make an Appointment
              </Link>
            </div>
            <div className="relative">
              <img
                src={WhoWeAreImg}
                alt="Who We Are | LawEdge"
                className="rounded-lg shadow-2xl w-full h-auto"
              />
              <div className="absolute inset-0 bg-royal-blue/10 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas Section */}
      <section className="py-20 bg-white" id="Services">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-4xl font-serif font-bold text-royal-blue mb-6">
              Our Practice Areas
            </h2>
            <p className="text-l text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We provide comprehensive legal services across multiple practice
              areas, delivering expert counsel tailored to your specific needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg"
              >
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-royal-blue rounded-full flex items-center justify-center group-hover:bg-law-gold transition-colors duration-300">
                      <area.icon className="w-10 h-10 text-law-gold group-hover:text-royal-blue transition-colors duration-300" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-royal-blue mb-4">
                    {area.title}
                  </h3>
                  <p className="text-l text-gray-600 mb-6 leading-relaxed">
                    {area.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


  {/* get started */}

  <section className="py-20" style={{ backgroundImage: `url(${getstartedImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl md:text-4xl font-serif font-bold text-royal-blue text-white mb-6">
           30 Years of Experienced in Various cases
          </h3>
          <p className="text-l text-gray-600 max-w-3xl mx-auto text-white leading-relaxed mb-8">
            Contact us today to schedule a consultation and take the first step towards resolving your legal matters with confidence.
          </p>
          <Link to="mailto:contact@hansburychambers.com" className="bg-royal-blue hover:bg-law-gold text-white font-bold py-3 px-6 rounded-full transition-colors duration-300">
            Contact Us
          </Link>
        </div>
      </section>


      {/* Our Attorneys */}

      <section className="py-20 bg-white" id="attorneys">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-4xl font-serif font-bold text-royal-blue mb-6">
              Meet Our Attorneys
            </h2>
            <p className="text-l text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our team of experienced attorneys is dedicated to providing exceptional legal representation and personalized service to our clients.
            </p>
          </div>

          {/* Placeholder for attorney profiles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Attorney 1 */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <img
                  src={SmithHansburyesq}
                  alt="Smith Hansbury esq"
                  className="w-32 h-32 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-royal-blue">Smith Hansbury esq</h3>
                <p className="text-gray-500 text-sm mb-4">Immigration Lawyer</p>
                <p className="text-l text-gray-600 leading-relaxed">
                  Smith Hansbury esq is a U.S. lawyer and a Co founder of Hansbury Law Corporation. Mr. Smith focuses his legal practice on helping individuals, families, working professionals, investors, and entrepreneurs file successfully lawsuits. So far he has a 90% win rate and he is licensed in California, New York, Kentucky, Alaska, Colorado, Connecticut, District of Columbia, Georgia, Illinois, Iowa, Massachusetts, Michigan, Minnesota, Missouri, Nebraska, New Hampshire, New York, North Carolina, North Dakota, Ohio, Oklahoma, Pennsylvania, Tennessee, Texas, Utah, Washington, West Virginia, Wisconsin and Wyoming.. Mr. Smith has a deep understanding of US Law. He has assisted over 450 clients from around the world. Mr. Smith received his Juris Doctor (J.D.) degree from UCLA School of Law and his Bachelor of Arts (B.A.) degree from UCLA as well. He is admitted to the State Bar of California. License State Bar of California Education UCLA School of Law (J.D.) University of California, Los Angeles (B.A.). J. David Rosenberg College of Law(Kentucky)
                </p>
              </CardContent>
            </Card>

            {/* Attorney 2 */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <img
                  src={SamuelCorbin}
                  alt="Samuel Corbin"
                  className="w-32 h-32 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-royal-blue">Samuel Corbin(Attorney)</h3>
                <p className="text-gray-500 text-sm mb-4">Head of International Practice</p>
                <p className="text-l text-gray-600 leading-relaxed">
                 Completed a Bachelor of Laws Degree from the University of Ottawa and was appointed to the Québec Bar in 1992. He is a member in good standing of both the Québec and Canadian Bar Associations. Mr. Samuel based in the United Arab Emirates and foresees both dubai and other gulf countries is recognized internationally as an expert in immigration law, and he brings a wealth of experience in providing comprehensive immigration law services to corporations and individuals.
                 </p>
              </CardContent>
            </Card>

            {/* Attorney 3 */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <img
                  src={LilyBain}
                  alt="Lily Bain"
                  className="w-32 h-32 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-royal-blue">Lily Bain</h3>
                <p className="text-gray-500 text-sm mb-4">Assistance Attorney</p>
                <p className="text-l text-gray-600 leading-relaxed">
                  Assists with the day to day coordination of Hong Kong office and heads up travel logistics for all of HLG offices worldwide and if required, VIP clients. She is in charge of case analysis, due diligence and processing of immigration matters specializing in Canadian programs.
                  </p>
              </CardContent>
            </Card>
          </div>
<br />
          <div className="grid grid-cols-1  md:grid-cols-3 gap-8">
            {/* Attorney 1 */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <img
                  src={PeterRobinson}
                  alt="Peter Robinson"
                  className="w-32 h-32 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-royal-blue">Peter Robinson</h3>
                <p className="text-gray-500 text-sm mb-4">Managing Partner, Attorney</p>
                {/* p to modal display */}
                <p className="text-l text-gray-600 leading-relaxed">
                 Received his law degree from the University of Miami in Coral Gables, Florida in 1995. Mr Peter has worked exclusively in the area of immigration law for the past twenty-six years.
                 </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
            <CardContent className="p-8 text-center">
                <img
                  src={MohammedSaad}
                  alt="Mohammed Saad"
                  className="w-32 h-32 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-royal-blue">Mohammed Saad</h3>
                <p className="text-gray-500 text-sm mb-4">Managing Partner, Attorney</p>
                <p className="text-l text-gray-600 leading-relaxed">
                  Having joined the Law Group in 2011, Mr Mohammed’s in-depth knowledge of the investment industry coupled with his legal background has facilitated his many roles in the organisation across its South East Asia offices including China, Vietnam, Hong Kong and the Philippines. </p>
              </CardContent>
            </Card>
           </div> 

          </div>
      </section>


      {/* Testimonials */}

      <section className="py-20 bg-white" id="testimonials">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-4xl font-serif font-bold text-royal-blue mb-6">
              What Our Clients Say
            </h2>
            <p className="text-l text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear from our satisfied clients about their experiences with our legal services.
            </p>
          </div>

          {/* Placeholder for testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <p className="text-l text-gray-600 mb-6 leading-relaxed">
                  “Testimonials about the services of HansburyLaw. solicitors, a set of highly innovative legal service providers with sophisticated knowledge of substantive law, procedural law, advisory and regulatory compliances, and corporate secretarial services.”
                </p>
                <h3 className="text-xl font-semibold text-royal-blue">John Doe</h3>
                <p className="text-gray-500 text-sm">CEO, Acme Corp</p>
              </CardContent>
            </Card>

            {/* Testimonial 2 */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <p className="text-l text-gray-600 mb-6 leading-relaxed">
                  “HansburyLaw has been excellent, efficient and very professional in his provision of legal service. I live abroad and finding a trustworthy legal representation for my late father’s estate has been impossible until I contracted HansburyLaw’s legal service. He is always able to provide insightful legal advice and he possesses an in-depth knowledge of the law he practices. I am impressed by the service I have received so far and look forward to Mr Ogundimu’s continued Legal representation..”
                 </p>
                <h3 className="text-xl font-semibold text-royal-blue">Jane Smith</h3>
                <p className="text-gray-500 text-sm">Entrepreneur</p>
              </CardContent>
            </Card>

            {/* Testimonial 3 */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <p className="text-l text-gray-600 mb-6 leading-relaxed">
                  "I can't thank Hansbury Law enough for their dedication and expertise. They fought tirelessly for my case and achieved a result that exceeded my expectations. Truly outstanding legal representation."  
                </p>
                <h3 className="text-xl font-semibold text-royal-blue">Emily Johnson</h3>
                <p className="text-gray-500 text-sm">Small Business Owner</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Home;
