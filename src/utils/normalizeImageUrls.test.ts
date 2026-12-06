import { normalizeImageUrls } from './normalizeImageUrls';

describe('normalizeImageUrls', () => {
  it('moves stored image URLs to the new domain without changing their object keys or query strings', () => {
    const input = {
      profileImageUrl: 'https://image.10mm.site/prod/member_profile/4/avatar.jpeg',
      records: [{ imageUrl: 'https://image.10mm.site/prod/mission_record/27/photo.png?v=1' }, null],
      presignedUrl: 'https://example.r2.cloudflarestorage.com/10mm-images/upload.png?signature=example',
      otherImage: 'https://image.10mm.site.example.com/default.png',
    };

    expect(normalizeImageUrls(input)).toEqual({
      profileImageUrl: 'https://image.tenmm.app/prod/member_profile/4/avatar.jpeg',
      records: [{ imageUrl: 'https://image.tenmm.app/prod/mission_record/27/photo.png?v=1' }, null],
      presignedUrl: input.presignedUrl,
      otherImage: input.otherImage,
    });
  });
});
