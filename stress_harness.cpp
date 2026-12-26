// CPU-only validation harness. Build with C++17.
// Run: ./stress 123
// Optional deterministic fault injection: ./stress 123 --inject
#include <cstdint>
#include <cstdio>
#include <limits>
#include <random>
#include <string>
#include <vector>

static void transform(const std::vector<std::uint32_t>& in,
                      std::vector<std::uint32_t>& out) {
    for (std::size_t i = 0; i < in.size(); ++i)
        out[i] = in[i] * 3u + 1u; // unsigned wraparound is defined
}

static std::uint32_t reference(std::uint32_t x) {
    // Compute in a wider type, then reduce to 32 bits.
    return static_cast<std::uint32_t>(std::uint64_t{x} * 3u + 1u);
}

int main(int argc, char** argv) {
    std::uint32_t seed = 123;
    bool inject = false;
    try {
        if (argc > 1) {
            std::size_t used = 0;
            std::string arg = argv[1];
            if (arg.empty() || arg[0] == '-') return 2;
            auto v = std::stoull(arg, &used, 10);
            if (used != arg.size() || v > std::numeric_limits<std::uint32_t>::max())
                return 2;
            seed = static_cast<std::uint32_t>(v);
        }
        if (argc > 2) {
            if (std::string(argv[2]) != "--inject" || argc > 3) return 2;
            inject = true;
        }
    } catch (...) {
        std::fprintf(stderr, "Usage: stress [seed] [--inject]\n");
        return 2;
    }

    const std::size_t sizes[] = {0, 1, 31, 32, 33, 255, 256, 257, 4095, 4096, 4097};
    std::mt19937 rng(seed);
    std::size_t checked = 0;
    for (int iteration = 0; iteration < 100; ++iteration) {
        for (auto n : sizes) {
            std::vector<std::uint32_t> input(n), output(n);
            for (auto& x : input) x = rng();
            transform(input, output);
            if (inject && n == 33) output[32] ^= 1u;
            for (std::size_t i = 0; i < n; ++i) {
                const auto expected = reference(input[i]);
                if (output[i] != expected) {
                    std::fprintf(stderr,
                        "FAIL seed=%u iteration=%d size=%zu index=%zu "
                        "input=%u expected=%u actual=%u\n",
                        static_cast<unsigned>(seed), iteration, n, i,
                        static_cast<unsigned>(input[i]), static_cast<unsigned>(expected),
                        static_cast<unsigned>(output[i]));
                    return 1;
                }
                ++checked;
            }
        }
    }
    std::printf("PASS seed=%u checked=%zu\n", static_cast<unsigned>(seed), checked);
    return 0;
}
