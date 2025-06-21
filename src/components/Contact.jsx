import Image from 'next/image';
import githubImg from '@/images/github.svg';
import linkedinImg from '@/images/linkdin.svg';
import instagramImg from '@/images/instagram.svg';
import mailImg from '@/images/email.svg';

const Contact = () => {
    return (
        <div className='bg-[#1E1E21] rounded-xl w-[99%] md:max-w-[50%] p-4 shadow-md h-full'>
            <h1 className='font-semibold text-xl mb-4 text-white'>Let's Connect</h1>

            <div className='flex gap-4 mb-4'>
                <a href='https://github.com/panu-27' target='_blank' rel='noopener noreferrer'>
                    <div className='bg-[#27272A] p-2 rounded-md hover:scale-105 transition-transform'>
                        <Image src={githubImg} alt="GitHub" width={20} height={20} className='invert' />
                    </div>
                </a>
                <a href='https://www.linkedin.com/in/pranav-zinjad27' target='_blank' rel='noopener noreferrer'>
                    <div className='bg-[#27272A] p-2 rounded-md hover:scale-105 transition-transform'>
                        <Image src={linkedinImg} alt="LinkedIn" width={20} height={20}  className='invert'/>
                    </div>
                </a>
                <a href='mailto:pranavzinjad27@gmail.com'>
                    <div className='bg-[#27272A] p-2 rounded-md hover:scale-105 transition-transform'>
                        <Image src={mailImg} alt="Email" width={20} height={20}  className='invert'/>
                    </div>
                </a>
                <a href='https://www.instagram.com/pranav_zinjad/' target='_blank' rel='noopener noreferrer'>
                    <div className='bg-[#27272A] p-2 rounded-md hover:scale-105 transition-transform'>
                        <Image src={instagramImg} alt="Instagram" width={20} height={20}  className='invert'/>
                    </div>
                </a>
            </div>

            <div className='mb-3'>
                <p className='text-gray-400 text-sm'>Email</p>
                <p className='text-gray-300 text-sm'>pranavzinjad27@gmail.com</p>
            </div>
            <div>
                <p className='text-gray-400 text-sm'>Address</p>
                <p className='text-gray-300 text-sm'>Pune, Maharashtra, India</p>
            </div>
        </div>
    );
};

export default Contact;
