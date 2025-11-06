import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, Target, Zap } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 md:py-32" style={{ backgroundColor: 'hsl(var(--background-about))' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">About Entertech</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            An ICT organization providing total IT solution and services for national and international requirements.
          </p>
        </div>

        <div className="max-w-4xl mx-auto text-center text-muted-foreground mb-16">
          <p className="mb-4">
            The primary objective of the companies is to provide total IT solution for our renowned Bangladeshi company to mobilize their current infrastructure and improve corporate performance by reducing costs, increasing profitability, and driving resource productivity through superior Software network and web solution.
          </p>
          <p>
            The Main object of the company is to build web based application where local, global all business organization and their customer will play in single umbrella without any charge. We will provide their requirements and data safety by cloud storage facility. Customer can trust and get their requirement easily.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                <Target className="h-8 w-8" />
              </div>
              <CardTitle className="font-headline mt-4">Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Introducing new trends and establishing novel ideas in the ICT sector for Bangladesh and worldwide and encouraging people participate in the growth of using technological and internet based services in their daily business and social activities.
              </p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                <Zap className="h-8 w-8" />
              </div>
              <CardTitle className="font-headline mt-4">Quality Focus</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Our success stems from a commitment to consistent methodology, effective project management, and rigorous quality assurance. We deliver high quality in every phase, backed by 24/7 customer support.
              </p>
            </CardContent>
          </Card>
          <Card className="text-center md:col-span-2 lg:col-span-1 hover:shadow-lg transition-shadow duration-300">
             <CardHeader>
              <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                <Eye className="h-8 w-8" />
              </div>
              <CardTitle className="font-headline mt-4">Our Team</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                A team of highly dedicated professionals from diverse backgrounds—technology, business, and liberal arts—working collectively to provide the best services worldwide and meet any client demand.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
