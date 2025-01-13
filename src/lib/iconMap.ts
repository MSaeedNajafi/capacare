import { FiFacebook, FiInstagram, FiMail, FiMapPin, FiTwitter, FiLinkedin, FiYoutube, FiSend, FiGithub, FiDribbble } from 'react-icons/fi';
import { TfiPinterest } from 'react-icons/tfi';
import { FaSnapchat } from 'react-icons/fa6';
import { FaWhatsapp } from 'react-icons/fa';
import { IconType } from 'react-icons';

export const iconMap: Record<string, IconType> = {
  FiFacebook: FiFacebook,
  FiInstagram: FiInstagram,
  FiMail: FiMail,
  FiMapPin: FiMapPin,
  FiTwitter: FiTwitter,
  FiLinkedin: FiLinkedin,
  FiYoutube: FiYoutube,
  FiPinterest: TfiPinterest,
  FiSnapchat: FaSnapchat,
  FiWhatsapp: FaWhatsapp,
  FiSend: FiSend,
  FiGithub: FiGithub,
  FiDribbble: FiDribbble,
};
