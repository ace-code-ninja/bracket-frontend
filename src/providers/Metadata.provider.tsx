import { Helmet, HelmetProvider } from 'react-helmet-async';

export const MetadataProvider = () => {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Pick-It Challenge</title>
      </Helmet>
    </HelmetProvider>
  );
};
