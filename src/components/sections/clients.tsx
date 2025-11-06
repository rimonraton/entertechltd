import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const clientsData = [
    { expertise: 'Accounting & Finance', name: 'The Daily Annando Bazar', industry: 'Publisher', installations: 1 },
    { expertise: 'Accounting & Finance', name: 'Glorious Builders and Developers Ltd', industry: 'Real Estate', installations: 1 },
    { expertise: 'Accounting & Finance', name: '3S Agro Services Ltd', industry: 'Agro', installations: 1 },
    { expertise: 'Accounting & Finance', name: 'Masco Group of Industries', industry: 'Textile', installations: 1 },
    { expertise: 'Inventory', name: 'Glorious Builders and Developers Ltd', industry: 'Real Estate', installations: 1 },
    { expertise: 'Inventory', name: '3S Agro Services Ltd', industry: 'Agro', installations: 1 },
    { expertise: 'HRM', name: 'The Daily Annando Bazar', industry: 'Publisher', installations: 1 },
    { expertise: 'HRM', name: '3S Agro Services Ltd', industry: 'Agro', installations: 1 },
    { expertise: 'POS', name: 'Akboria Group', industry: 'Food', installations: 16 },
    { expertise: 'ERP (Developing)', name: 'Akboria Group', industry: 'Food', installations: '-' },
];

export function Clients() {
  return (
    <section id="clients" className="py-20 md:py-32" style={{ backgroundColor: 'hsl(var(--background-clients))' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Clients</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We are proud to have worked with a diverse range of clients across various industries.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Client Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Expertise</TableHead>
                  <TableHead>Name of Clients</TableHead>
                  <TableHead>Industries</TableHead>
                  <TableHead className="text-right"># of Installations</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clientsData.map((client, index) => (
                  <TableRow key={index} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{client.expertise}</TableCell>
                    <TableCell>{client.name}</TableCell>
                    <TableCell>{client.industry}</TableCell>
                    <TableCell className="text-right">{client.installations}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
