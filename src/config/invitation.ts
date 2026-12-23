export type Memory = {
  title: string
  text: string
}

export const invitation = {
  graduateName: 'Nguyễn Thành An',
  avatarUrl: '/avatar.jpg',
  university: 'Trường Đại học Công nghệ Kỹ thuật TP. Hồ Chí Minh',
  degree: 'Ngành Kỹ thuật Dữ liệu',
  classYears: 'Khóa 2022 – 2026',
  dateTimeISO: '2027-01-09T10:00:00+07:00',
  endDateTimeISO: '2027-01-09T11:00:00+07:00',
  timeZone: 'Asia/Ho_Chi_Minh',
  venue: 'Trường Đại học Công nghệ Kỹ thuật TP. Hồ Chí Minh',
  address: 'Số 1 Võ Văn Ngân, Phường Thủ Đức, TP. Hồ Chí Minh',
  contactPhone: '0338 117 231',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng%20%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20C%C3%B4ng%20ngh%E1%BB%87%20K%E1%BB%B9%20thu%E1%BA%ADt%20TP.HCM%2C%201%20V%C3%B5%20V%C4%83n%20Ng%C3%A2n%2C%20Th%E1%BB%A7%20%C4%90%E1%BB%A9c%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh',
  rsvpEndpoint: 'https://script.google.com/macros/s/AKfycbxJrm1mvbPFpG7NUbmwwi-1xOQTK4kohAuG8-c9ZCP4uDbxsypGVKGZTUwNkA7cbP37Uw/exec',
  memories: [
    { title: 'The beginning of everything.', text: 'Ngày đầu bước chân vào giảng đường, bỡ ngỡ mà háo hức.' },
    { title: 'Days worth remembering.', text: 'Những buổi học muộn, những mùa thi thức trắng cùng nhau.' },
    { title: 'Growing, together.', text: 'Bạn bè, thầy cô và những người đã luôn ở bên cạnh.' },
    { title: 'One beautiful chapter.', text: 'Khép lại một chương, mở ra một hành trình mới.' },
  ] as Memory[],
  musicUrl: '/dam-ruc-ro.mp3',
  invitationMessage: [
    'Thanh xuân là một hành trình thật đẹp.',
    'Cảm ơn vì đã trở thành một phần trong những năm tháng đáng nhớ của mình.',
    'Ngày tốt nghiệp sẽ càng ý nghĩa hơn khi có những người thân yêu ở bên cạnh.',
    'Mình rất mong được gặp bạn!',
  ],
  siteUrl: 'https://thumoitotnghiepthanhan.vercel.app/',
  shareImageUrl: '/anhtotnghiep.jpg',
}
