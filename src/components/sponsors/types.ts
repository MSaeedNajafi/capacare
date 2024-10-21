// Todo (Eemeli): Replace with Codegen type
export interface SponsorSlide {
  sponsorName: string;
  sponsorLocation: string;
  sponsorDescription: string;
  sponsorUrl: string;
  sponsorLogo: {
    image: {
      _ref: string;
      _type: string;
    };
    alt: string;
  };
}
