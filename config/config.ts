export const environments = {
  QA: {
    baseUrl: 'https://scentelio.com/'
  },
  STAGE: {
    baseUrl: 'https://scentelio.com/'
  },
  PROD: {
    baseUrl: 'https://scentelio.com/'
  }
};

export const environmentsQA = {
  QA: {
    baseUrl: 'https://targetqa.com/lab/playwright-install-playwright-and-run-the-example'
  },
  STAGE: {
    baseUrl: 'https://scentelio.com/'
  },
  PROD: {
    baseUrl: 'https://scentelio.com/'
  }
};


export const config = {scentelio:environments.PROD, targetqa:environmentsQA.QA};