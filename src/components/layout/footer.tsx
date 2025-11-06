import { Logo } from '@/components/logo';
import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  const corporateOffice = '121 (4th Floor) Jibon Bima Bhaban Motijheel, Dhaka-1000';
  const projectOffice = 'Rupali Insurance Bhaban (6th Floor), 7, Rajuk Avenue Motijheel, Dhaka -1000';
  const phones = ['+88 019 66636666', '+88 017 11209891'];
  const email = 'info@entertechltd.com';

  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Logo className="h-10 w-auto mb-4" />
            <p className="text-sm text-muted-foreground">
              Providing total IT solutions and services for national and international requirements.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-muted-foreground hover:text-primary"><Twitter /></a>
              <a href="#" className="text-muted-foreground hover:text-primary"><Github /></a>
              <a href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></a>
            </div>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground tracking-wider uppercase">Corporate Office</h3>
            <p className="mt-4 text-sm text-muted-foreground">{corporateOffice}</p>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground tracking-wider uppercase">Project Office</h3>
            <p className="mt-4 text-sm text-muted-foreground">{projectOffice}</p>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground tracking-wider uppercase">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {phones.map(phone => <li key={phone}>Phone: {phone}</li>)}
              <li>Email: {email}</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Enter Technologies Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
