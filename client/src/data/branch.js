export const PATIA_BRANCH = {
  brandName: 'Sukham Spa',
  legalName: 'Sukham Beauty & Holistic Healing Pvt. Ltd.',
  branchName: 'Patia Sanctuary',
  shortLocation: 'Patia, Bhubaneswar',
  address: 'Plot No-115, Gayatri Vihar, Patia Chhak, Patia, Bhubaneswar – 751024, Odisha',
  landmark: 'Near Patia Chhak, Gayatri Vihar Lane (Minutes from KIIT Square & Infocity)',
  phoneDisplay: '+91 98611 99309',
  phoneRaw: '+919861199309',
  whatsappNumber: '919861199309',
  email: 'sukhamhealing2@gmail.com',
  hoursDisplay: 'Mon – Sun: 10:00 AM – 10:00 PM',
  openHour: 10,
  closeHour: 22,
  googleRating: '4.8',
  reviewCountLabel: '380+ Local Reviews',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sukham+Beauty+%26+Holistic+Healing+Patia+Bhubaneswar',
  googleWriteReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=Sukham+Beauty+%26+Holistic+Healing+Patia+Bhubaneswar',
  googleMapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14963.985463982906!2d85.8218654!3d20.3417688!3m2!1i1024!2i1024!4f13.1!3m3!1m2!1s0x3a1909ef4079310b%3A0x26b0a70a7d877788!2sSukham%20Beauty%20%26%20Holistic%20Healing%20Patia!5e0!3m2!1sen!2sin!4v1681121513629!5m2!1sen!2sin',
  sisterBranch: {
    name: 'Chandrasekharpur Branch',
    address: 'Plot No-22, District Centre, Chandrasekharpur, Bhubaneswar – 751016',
    phoneDisplay: '+91 82491 30084',
    hours: 'Mon – Sun: 11:00 AM – 9:00 PM',
  },
};

export function isPatiaOpenNow() {
  const now = new Date();
  const istMinutes = (now.getUTCHours() * 60 + now.getUTCMinutes() + 330) % (24 * 60);
  const istHour = Math.floor(istMinutes / 60);
  return istHour >= PATIA_BRANCH.openHour && istHour < PATIA_BRANCH.closeHour;
}
