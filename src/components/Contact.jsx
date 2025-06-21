'use client';
import Image from 'next/image';
import githubImg from '@/images/github.svg';
import linkedinImg from '@/images/linkdin.svg';
import instagramImg from '@/images/instagram.svg';
import mailImg from '@/images/email.svg';

const Contact = () => {
  return (
    <div
      className='
        bg-contact-card-bg rounded-xl w-[99%] md:max-w-[50%] p-4 
        border border-contact-card-border
        transition-colors duration-300
      '
    >
      <h1 className='font-semibold text-xl mb-4 text-contact-card-heading'>Let's Connect</h1>

      <div className='flex gap-4 mb-4'>
        {[
          { href: 'https://github.com/panu-27', img: githubImg, alt: 'GitHub' },
          { href: 'https://www.linkedin.com/in/pranav-zinjad27', img: linkedinImg, alt: 'LinkedIn' },
          { href: 'mailto:pranavzinjad27@gmail.com', img: mailImg, alt: 'Email' },
          { href: 'https://www.instagram.com/pranav_zinjad/', img: instagramImg, alt: 'Instagram' },
        ].map((item, index) => (
          <a key={index} href={item.href} target='_blank' rel='noopener noreferrer'>
            <div
              className='
                bg-contact-icon-bg p-2 rounded-md hover:scale-105 transition-transform
                flex items-center justify-center
              '
            >
              <Image
                src={item.img}
                alt={item.alt}
                width={20}
                height={20}
                className='invert-0 dark:invert transition-all duration-300'
              />
            </div>
          </a>
        ))}
      </div>

      <div className='mb-3'>
        <p className='text-contact-detail-label text-sm'>Email</p>
        <p className='text-contact-detail-text text-sm'>pranavzinjad27@gmail.com</p>
      </div>
      <div>
        <p className='text-contact-detail-label text-sm'>Address</p>
        <p className='text-contact-detail-text text-sm'>Pune, Maharashtra, India</p>
      </div>
    </div>
  );
};

export default Contact;