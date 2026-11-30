import { MapPin, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { ExternalLink, Github, Linkedin, Magnetic, SectionHead } from '../components/ui'
import { useDocTitle } from '../hooks'

export default function Contact() {
  useDocTitle('Contact | Prasad Gugulothu', 'Contact Prasad Gugulothu via LinkedIn or GitHub. Hyderabad, India.')
  return (
    <div className="container-x section">
      <SectionHead eyebrow="Contact" title="Let’s build something intelligent" lead="The best way to reach me is LinkedIn. I’m open to Python, Generative AI, LLM and automation engineering roles." />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="card grid gap-4 p-7">
          <Magnetic><ExternalLink className="btn btn-primary" href={profile.links.linkedin}><Linkedin size={16} /> Message me on LinkedIn</ExternalLink></Magnetic>
          <Magnetic><ExternalLink href={profile.links.github}><Github size={16} /> github.com/{profile.githubUser}</ExternalLink></Magnetic>
          {profile.email && <a className="btn" href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>}
        </div>
        <div className="card grid content-start gap-3 p-7">
          <p className="flex items-center gap-2"><MapPin size={16} className="text-accent" /> {profile.location}</p>
          <p className="text-muted">{profile.role} at {profile.org}.</p>
          <p className="text-sm text-muted">There is no contact form on this site, so nothing you type is collected. A professional email address will be added once approved.</p>
        </div>
      </div>
    </div>
  )
}
