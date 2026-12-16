
export class TestLogger {

    static info(message: string) {
        console.log(`ℹ️ [INFO] ${message}`);
    }

    static request(method: string, url: string, payload?: unknown) {
        console.log(`➡️ [REQUEST] ${method} ${url}`);

        if (payload !== undefined) {
            console.log(
                'Request Payload:',
                JSON.stringify(payload, null, 2)
            );
        }
    }

    static response(status: number, body: unknown) {
        console.log(`⬅️ [RESPONSE] Status: ${status}`);
        console.log('Response Body:', body);
    }

    static pass(message: string) {
        console.log(`✅ [PASS] ${message}`);
    }

    static fail(message: string) {
        console.error(`❌ [FAIL] ${message}`);
    }

    static error(message: string, error: unknown) {
        console.error(`❌ [ERROR] ${message}`, error);
    }
}
