import Item from '@/ui/components/elements/Item/Item';

export default function About() {
  const items = [
    { icon: 'fa-medkit', title: 'Become A student', text: 'Join our surgical training program', url: 'https://www.w3schools.com/' },
    {
      icon: 'fa-user-md',
      title: 'Become A Trainer',
      text: 'Do you wish to help with our surgical training program?',
      url: 'https://www.w3schools.com/',
    },
    { icon: 'fa-credit-card-alt', title: 'make a donation', text: 'Support our work', url: 'https://www.w3schools.com/' },
  ];
  return (
    <div className="font-mono z-10 w-full items-center justify-between lg:flex lg:flex-col">
      <h1>About Page</h1>
      {/* <div>
        <h1>Section 1</h1>
        <p>Some text</p>
      </div> */}
      <div className="w-full items-center lg:flex lg:flex-col">
        {/* <h1>Section 2</h1> */}
        <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-2.5 p-2.5">
          {items.map((item) => (
            <Item key={item.title} icon={item.icon} title={item.title} text={item.text} redirectUrl={item.url} />
          ))}
        </div>
      </div>
      <div>
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrs standard dummy text ever since
        the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five
        centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of
        Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of
        Lorem Ipsum.
      </div>
    </div>
  );
}
