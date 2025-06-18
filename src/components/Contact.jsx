import Image from 'next/image';
import githubImg from '@/images/github.svg';
import linkedinImg from '@/images/linkdin.svg';
import instagramImg from '@/images/instagram.svg';
import mailImg from '@/images/email.svg';

const Contact = () => {
    return (
        <div>
            <h1>Let'connect</h1>
            <div>
                <a href='https://github.com/panu-27'>
                    <Image src={githubImg}/>
                </a>
                <a href='www.linkedin.com/in/pranav-zinjad27'>
                    <Image src={linkedinImg}/>
                </a>
                <a href='pranavzinjad272gmail.com'>
                    <Image src={mailImg}/>
                </a>
                <a href='https://www.instagram.com/pranav_zinjad/'>
                    <Image src={instagramImg}/>
                </a>
            </div>
            <div>
                <p>Email Address</p>
                <p>pranavzinjad27@gmail.com</p>
            </div>
            <div>
                <p>Addres</p>
                <p>Pune , Maharastra , India</p>
            </div>
        </div>
    );
};

export default Contact;
