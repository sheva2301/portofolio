import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import camera_icon from './camera-icon.png';
import node from './node.png';
import github from './github.jpeg';
import bootstrap from './bootstrap.png';
import Link from 'next/link';

export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark,
    camera_icon,
    bootstrap,
    node,
    github
};

export const workData = [
    {
        title: 'Back End',
        description: 'Web Development',
        bgImage: '/work-1.png',
        link: 'https://wadoohgangss.vercel.app',
    },
    {
        title: 'UI/UX Designing',
        description: 'UI/UX Design',
        bgImage: '/work-4.png',
        link: 'https://www.figma.com/design/8G30Mz69sfzB4PSjanCo6T/Untitled?node-id=1-74&t=AZ1LxHuHFdOqqUhS-1',
    },
    {
        title: 'Video Editor',
        description: 'Tiktok Klip Editor',
        bgImage: '/work-2.jpg',
        link: 'https://www.tiktok.com/@paulie_xy',
    },
    {
        title: 'Publication Documentation',
        description: 'Video, Foto, and Design',
        bgImage: '/work-3.jpg',
        link: 'https://drive.google.com/drive/folders/1e7on6GDLi5pvW1KjQ8S5aHJu7LklreFD?usp=sharing'
    },
]

export const serviceData = [
    { icon: assets.web_icon, title: 'Web Design', description: 'Providing web design and development services to create responsive, visually appealing, and user-friendly websites tailored to your business or project needs.', link: 'https://wadoohgangss.vercel.app' },
    { icon: assets.camera_icon, title: 'Photography & Videography', description: 'Professional photography and videography services that capture moments with creativity, precision, and high-quality results for various events and projects.', link: '' },
    { icon: assets.ui_icon, title: 'UI/UX Design', description: 'Offering UI/UX design services to craft intuitive, user-friendly, and visually engaging digital interfaces that improve usability and enhance overall user experience.', link: '' },
    { icon: assets.graphics_icon, title: 'Video Editing', description: 'Professional video editing services to craft engaging, high-quality videos tailored to your content, brand, or event needs.', link: '' 
}

]

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'HTML CSS, Javascript, React Js, Next Js' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'Software Engineering in High School and Informatics Engineering in College ' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built more than 5 projects' }
];

export const toolsData = [
    assets.vscode, assets.node, assets.bootstrap, assets.figma, assets.github
];