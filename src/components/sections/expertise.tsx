import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const expertiseData = {
  "Analysis and Design": ["Object Oriented Analysis and Design (OOAD)", "UML", "Rational Rose", "SaaS", "Design Pattern", "Agile Scrum"],
  "Operating System": ["Windows Server", "Linux", "Android", "Windows Mobile", "Hyper V", "Ubuntu"],
  "Interface and Development": ["C#.net", "VB.net", "Java", "C++", "ADO.net", "XML", "PHP", "Ruby on Rails", "J2ME", "J2EE", "WCF", "WPF", "Silverlight"],
  "Web Application": ["ASP.net", "PHP", "JSP", "JavaScript", "HTML", "Macromedia flash"],
  "Database System": ["MS SQL Server", "Oracle", "MySQL", "PostGre SQL"],
  "Server Systems": ["Windows Server", "Linux Server", "IIS", "Apache", "DNS", "Microsoft Exchange Server"],
  "Reporting": ["Crystal Report", "Active Reports", "SQL Server Reporting Service"],
  "2D/3D Graphics & Video": ["Adobe Photoshop", "Illustrator", "3D Studio Max", "Adobe Premiere", "After Effect"],
  "Project Management": ["MS Project", "JIRA (via Rally/FogBugz etc)", "Bugzilla", "Mantis"],
  "Others": ["Sharepoint", "Dynamics CRM", "NAV"]
};


export function Expertise() {
  return (
    <section id="expertise" className="py-20 md:py-32" style={{ backgroundColor: 'hsl(var(--background-expertise))' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Technical Expertise</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We are proficient in a wide array of modern technologies to build robust and scalable solutions.
          </p>
        </div>
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {Object.entries(expertiseData).map(([category, skills]) => (
                <div key={category}>
                  <h3 className="font-headline font-semibold mb-4 text-primary">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
