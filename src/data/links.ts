import type { SvgComponent } from 'astro/types';
import CodeIcon from '../icons/code.svg';
import FacebookIcon from '../icons/facebook.svg';
import GithubIcon from '../icons/github.svg';
import GlobeIcon from '../icons/globe.svg';
import InstagramIcon from '../icons/instagram.svg';
import MailIcon from '../icons/mail.svg';
import PhoneIcon from '../icons/phone.svg';
import TiktokIcon from '../icons/tiktok.svg';
import WhatsappIcon from '../icons/whatsapp.svg';
import XIcon from '../icons/x.svg';

export interface Link {
  label: string;
  href: string;
  icon: SvgComponent;
}

export interface LinkGroup {
  title: string;
  links: Link[];
}

const whatsappMessage = `Halo LSM JERAT Papua,
Perkenalkan, saya [Nama Anda] dari [Perusahaan atau Instansi].
Saya ingin [Tuliskan tujuan Anda chat].
Mohon informasinya dan saya harap bisa berdiskusi lebih lanjut.
Terima kasih.`;

export const linkGroups: LinkGroup[] = [
  {
    title: 'Situs Web',
    links: [
      { label: 'Kunjungi Situs Utama Kami', href: 'https://jeratpapua.org', icon: GlobeIcon },
    ],
  },
  {
    title: 'Hubungi Kami',
    links: [
      {
        label: 'Hubungi Kami via WhatsApp',
        href: `https://wa.me/62811481184?text=${encodeURIComponent(whatsappMessage)}`,
        icon: WhatsappIcon,
      },
      { label: 'Kirim Email ke Kami', href: 'mailto:office@jeratpapua.org', icon: MailIcon },
      { label: 'Telepon (0967) 5170983', href: 'tel:+629675170983', icon: PhoneIcon },
    ],
  },
  {
    title: 'Media Sosial',
    links: [
      { label: 'Lihat Kegiatan di Instagram', href: 'https://instagram.com/jerat_papua', icon: InstagramIcon },
      { label: 'Ikuti Kami di Facebook', href: 'https://www.facebook.com/profile.php?id=61591322589153', icon: FacebookIcon },
      { label: 'Ikuti Kami di X (Twitter)', href: 'https://x.com/jerat_papua', icon: XIcon },
      { label: 'Ikuti Kami di TikTok', href: 'https://tiktok.com/@jeratpapua', icon: TiktokIcon },
    ],
  },
  {
    title: 'Open Source',
    links: [
      { label: 'Eksplorasi Proyek Open Source Kami', href: 'https://jeratpapua.github.io', icon: CodeIcon },
      { label: 'Jelajahi GitHub Kami', href: 'https://github.com/jeratpapua', icon: GithubIcon },
    ],
  },
];
