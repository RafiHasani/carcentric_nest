export default () => ({
  elk: {
    elk_host: process.env.ELASTICSEARCH_NODE || 'http://elasticsearch:9200',
  },
});
