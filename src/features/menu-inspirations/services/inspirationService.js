const BASE_URL = 'https://miseos-api.corral.dk/api/v1';

const streamInspirations = async ({ onStatus, onDish, onDone, onError }) => {
  const token = localStorage.getItem('token');

  try {
    const response = await fetch(`${BASE_URL}/menu-inspirations/stream`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'text/event-stream',
      },
    });

    if (!response.ok) {
      throw new Error('Kunne ikke forbinde til stream.');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let buffer = '';
    let eventType = '';

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const events = buffer.split('\n\n');

      buffer = events.pop();

      for (const event of events) {
        const lines = event.split('\n');

        let eventType = '';
        let data = '';

        for (const line of lines) {
          if (line.startsWith('event:')) {
            eventType = line.replace('event:', '').trim();
          }

          if (line.startsWith('data:')) {
            data = line.replace('data:', '').trim();
          }
        }

        switch (eventType) {
          case 'status':
            onStatus?.(data);
            break;

          case 'dish':
            onDish?.(JSON.parse(data));
            break;

          case 'done':
            onDone?.();
            return;

          case 'error':
            onError?.(data);
            return;
        }
      }
    }
  } catch (error) {
    onError?.(error.message);
  }
};

export default { streamInspirations };
