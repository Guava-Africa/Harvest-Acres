import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

interface LeadershipRole {
  name?: string;
  title: string;
  icon: string;
  focus: string;
  bio: string;
  photo?: string;
  photoAlt?: string;
}

interface OperationFact {
  icon: string;
  title: string;
  detail: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterModule, LucideAngularModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
})
export class AboutComponent implements AfterViewInit, OnDestroy {
  private revealObserver?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  readonly chairmanQuote =
    'At Harvest Acres, we believe that natural refreshment is essential to healthy, thriving communities. Our commitment to quality, integrity, and innovation drives us to craft beverages that Zimbabweans can trust — from locally sourced ingredients to every bottle on the shelf. We are building a varied beverage enterprise that serves families, businesses, and hospitality partners while championing sustainable practices across everything we do.';

  readonly chairman: LeadershipRole = {
    name: 'Eng. Tafadzwa Muguti',
    title: 'Group Chairman',
    icon: 'crown',
    focus: 'Strategic direction & governance',
    bio: 'Provides board leadership and long-term vision for Harvest Acres as a proudly Zimbabwean beverage enterprise.',
    photo: '/Images/chairman.png',
    photoAlt: 'Eng. Tafadzwa Muguti, Group Chairman',
  };

  readonly generalManager: LeadershipRole = {
    name: 'Mr F. Chidawanyika',
    title: 'General Manager',
    icon: 'briefcase',
    focus: 'Overall operations & growth',
    bio: 'Leads day-to-day execution across production, commercial, technical, and finance — aligning teams with the company vision to deliver health-conscious beverages nationwide through our retail and wholesale network.',
    photo: '/Images/general-manager.png',
    photoAlt: 'Mr F. Chidawanyika, General Manager',
  };

  readonly teamOnly =
    inject(ActivatedRoute, { optional: true })?.snapshot.data['teamOnly'] ===
    true;

  readonly managers = [
    {
      name: 'Tsitsi Rubvuta',
      title: 'Production Manager',
      icon: 'factory',
      bio: 'Oversees beverage production and helps maintain consistent quality across every batch.',
    },
    {
      name: 'Mitchell Muguti',
      title: 'Supply Chain Manager',
      icon: 'shopping-cart',
      bio: 'Coordinates sourcing, inventory, and distribution so ingredients and finished products move on schedule.',
    },
    {
      name: 'Rugare Rutani',
      title: 'Sales & Marketing Manager',
      icon: 'megaphone',
      bio: 'Builds customer and retail relationships and leads campaigns that promote Harvest Acres products.',
    },
  ];

  readonly coreValues: CoreValue[] = [
    {
      icon: 'lightbulb',
      title: 'Innovation',
      description:
        'Continuously expanding through smart dispensing solutions and a dynamic product range.',
    },
    {
      icon: 'leaf',
      title: 'Sustainability',
      description:
        'Committed to eco-friendly packaging, responsible sourcing, and reducing environmental impact.',
    },
    {
      icon: 'heart',
      title: 'Customer-Centricity',
      description:
        'Serving consumers and businesses with flexibility, responsiveness, and care.',
    },
    {
      icon: 'award',
      title: 'Quality First',
      description:
        'Dedicated to safe, high-standard beverages made with natural juices, powders, and concentrates.',
    },
  ];

  readonly operations: OperationFact[] = [
    {
      icon: 'map-pin',
      title: 'Headquarters',
      detail: 'No. 1 Martin Drive, Msasa, Harare, Zimbabwe',
    },
    {
      icon: 'factory',
      title: 'Production Facility',
      detail: 'Harare facility with advanced beverage processing systems',
    },
    {
      icon: 'trending-up',
      title: 'Production Capacity',
      detail: '1,500 litres daily (approximately 45,000 litres monthly)',
    },
    {
      icon: 'shield-check',
      title: 'Quality Assurance',
      detail: 'Strict hygiene, safety, and quality control standards',
    },
  ];

  ngAfterViewInit(): void {
    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('ab-revealed');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );

    this.el.nativeElement
      .querySelectorAll('.ab-reveal')
      .forEach((node) => this.revealObserver?.observe(node));
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }
}
