import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, ShoppingCart, LayoutTemplate, Smartphone, Network, ShieldCheck, Briefcase } from 'lucide-react';

const services = [
  {
    icon: Code,
    title: 'Software Development',
    description: 'Custom desktop, web, and ERP applications tailored to your business needs for maximum satisfaction and performance.',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce',
    description: 'Visually appealing online stores, custom shopping carts, and e-commerce strategy to boost your online business.',
  },
  {
    icon: LayoutTemplate,
    title: 'Website Design',
    description: 'Cost-effective website design and creation using the latest technologies to establish a strong online presence.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Application',
    description: 'Innovative and smooth mobile apps to connect with your customers and run your business globally.',
  },
  {
    icon: Network,
    title: 'Networking Solution',
    description: 'Integrated networking platforms to connect multiple locations into one seamless and efficient system.',
  },
  {
    icon: ShieldCheck,
    title: 'Information System Audit (ISA)',
    description: 'Comprehensive audits of your information systems to ensure security, integrity, and compliance.',
  },
  {
    icon: Briefcase,
    title: 'IT Enabled Services (ITES)',
    description: 'A range of BPO services including SEO, Data Entry, and Graphic Design to support your business processes.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32" style={{ backgroundColor: 'hsl(var(--background-services))' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Competences</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We offer a wide range of IT solutions to help your business grow and succeed.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
