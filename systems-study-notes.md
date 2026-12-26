# Systems Study Lab

Preparation for NVIDIA System Software Engineer JR2030549.

## Role and priorities

The posting emphasizes C/C++, OS fundamentals, PC architecture, debugging, stress workloads and diagnostics. It asks for 3+ years of related experience and a relevant degree or equivalent experience.

## Suggested plan

- **Week 1 · C/C++ and algorithms** — Pointers, lifetime, bit operations, build tools and search. Write and test small programs.
- **Week 2 · Operating systems** — Processes, syscalls, scheduling, virtual memory and I/O. Trace a real Linux program.
- **Week 3 · Architecture and concurrency** — Caches, PCIe, DMA, GPU execution, locks and ordering. Draw ownership and timing diagrams.
- **Week 4 · Drivers and validation** — Interrupts, lifecycle, stress workloads, memory patterns and diagnostics. Build a mock test harness.
- **Week 5 · Debugging and rehearsal** — Profile a controlled experiment, write an incident report and complete a mock interview.

## Start here · computer basics

### 01 · How a computer runs a program

Compiled instructions are stored in a binary file.

#### Start from the basics

A program is a file containing instructions and data. When you run it, the OS creates an execution environment and the CPU executes instructions.

**Program** — A stored set of instructions.

**CPU** — The processor that executes machine instructions.

**Register** — Small CPU storage for immediate values and state.

**Follow a simple example**

1. Write a small C program and compile it into a binary.
2. Start the binary. The OS maps its code and data and schedules a thread.
3. The CPU executes instructions and requests kernel services for I/O.

**Watch for this** — A source file and an executing process are different things.

#### Visual walkthrough

1. **Program file** — Compiled instructions are stored in a binary file. Study cue — Explain this step in your own words before advancing.
2. **Memory** — The operating system maps program code and data into a process address space. Study cue — Explain this step in your own words before advancing.
3. **Execution** — The CPU fetches and executes instructions, using registers for immediate values. Study cue — Explain this step in your own words before advancing.
4. **I/O** — The program requests operating-system services when it needs files or devices. Study cue — Explain this step in your own words before advancing.

#### Study notes

**Program file**

Compiled instructions are stored in a binary file.

**Memory**

The operating system maps program code and data into a process address space.

**Execution**

The CPU fetches and executes instructions, using registers for immediate values.

**I/O**

The program requests operating-system services when it needs files or devices.

#### Worked example

1. Write a small C program and compile it into a binary.
2. Start the binary. The OS maps its code and data and schedules a thread.
3. The CPU executes instructions and requests kernel services for I/O.

#### Code example

```
/* Conceptual walkthrough. Use the diagram and practice task to trace the system. */
```

#### End-of-lesson rapid-fire questions

**Does the CPU execute a source file directly?**

Usually a C/C++ compiler produces machine code first. The CPU executes machine instructions.

**What is a CPU register?**

A small storage location in the CPU used for values or execution state.

#### Practice

Trace a program that reads a sample, adds one and prints the result.

RF connection — Use an RF application as a familiar example. Draw the path from the application through the OS to the device.

Reference — C++ reference · language and library https://en.cppreference.com/

### 02 · Bits, bytes & hexadecimal

A bit has two possible values, 0 and 1.

#### Start from the basics

Binary uses two digits. A byte has eight bits, and hexadecimal gives a compact way to write groups of four bits.

**Bit** — A single 0 or 1.

**Byte** — Eight bits.

**Hexadecimal** — Base 16, using 0–9 and A–F.

**Follow a simple example**

1. Split 0x2A into 2 and A. A represents decimal 10.
2. Calculate 2 × 16 + 10 = 42.
3. Expand each digit to four bits to get 0010 1010.

**Watch for this** — 0x10 means sixteen in decimal. The prefix 0x indicates hexadecimal.

#### Visual walkthrough

1. **Bit** — A bit has two possible values, 0 and 1. Study cue — Explain this step in your own words before advancing.
2. **Byte** — A byte contains eight bits and can represent 256 distinct patterns. Study cue — Explain this step in your own words before advancing.
3. **Hexadecimal** — Hex uses digits 0–9 and A–F. One hex digit represents four bits. Study cue — Explain this step in your own words before advancing.
4. **Units** — One KiB is 1024 bytes. Keep units explicit when calculating sizes. Study cue — Explain this step in your own words before advancing.

#### Study notes

**Bit**

A bit has two possible values, 0 and 1.

**Byte**

A byte contains eight bits and can represent 256 distinct patterns.

**Hexadecimal**

Hex uses digits 0–9 and A–F. One hex digit represents four bits.

**Units**

One KiB is 1024 bytes. Keep units explicit when calculating sizes.

#### Worked example

1. Split 0x2A into 2 and A. A represents decimal 10.
2. Calculate 2 × 16 + 10 = 42.
3. Expand each digit to four bits to get 0010 1010.

#### Code example

```
/* Conceptual walkthrough. Use the diagram and practice task to trace the system. */
```

#### End-of-lesson rapid-fire questions

**What is 0x10 in decimal?**

16. The left hex digit represents one group of 16.

**How many bytes are in 4 KiB?**

4096 bytes, because 4 × 1024 = 4096.

#### Practice

Convert 0x2A to binary and decimal. Check that it is 00101010 and 42.

RF connection — Use an RF application as a familiar example. Draw the path from the application through the OS to the device.

Reference — C++ reference · language and library https://en.cppreference.com/

### 03 · RAM, storage & addresses

An SSD or disk retains files when power is off.

#### Start from the basics

RAM holds working data. Persistent storage keeps files across power cycles. An address identifies a location in an address space.

**RAM** — Working physical memory.

**Storage** — Persistent files on a device such as an SSD.

**Address** — A location identifier, often virtual in an application.

**Follow a simple example**

1. An RF capture file exists on persistent storage.
2. The application requests a read. The OS may use cached data or fetch it from storage.
3. The application reads the returned bytes through its virtual address space.

**Watch for this** — Virtual addresses do not directly identify physical RAM locations.

#### Visual walkthrough

1. **Storage** — An SSD or disk retains files when power is off. Study cue — Explain this step in your own words before advancing.
2. **RAM** — System RAM holds currently used data and code. Its contents are usually lost when power is off. Study cue — Explain this step in your own words before advancing.
3. **Address** — An address identifies a location in an address space. Programs usually use virtual addresses. Study cue — Explain this step in your own words before advancing.
4. **Transfer** — The OS and hardware arrange mappings so the CPU can access permitted data. Study cue — Explain this step in your own words before advancing.

#### Study notes

**Storage**

An SSD or disk retains files when power is off.

**RAM**

System RAM holds currently used data and code. Its contents are usually lost when power is off.

**Address**

An address identifies a location in an address space. Programs usually use virtual addresses.

**Transfer**

The OS and hardware arrange mappings so the CPU can access permitted data.

#### Worked example

1. An RF capture file exists on persistent storage.
2. The application requests a read. The OS may use cached data or fetch it from storage.
3. The application reads the returned bytes through its virtual address space.

#### Code example

```
/* Conceptual walkthrough. Use the diagram and practice task to trace the system. */
```

#### End-of-lesson rapid-fire questions

**Is RAM the same as an SSD?**

No. RAM is working memory; an SSD provides persistent storage. The OS can move or load data between them.

**Is an address the data itself?**

No. An address identifies a location. Reading that location obtains data.

#### Practice

Draw where an RF capture file lives before and after an application reads it.

RF connection — Use an RF application as a familiar example. Draw the path from the application through the OS to the device.

Reference — Linux · memory management concepts https://docs.kernel.org/admin-guide/mm/concepts.html

### 04 · Operating systems & privilege

Applications run with restricted privileges.

#### Start from the basics

The operating system manages shared hardware and resources. Applications request privileged operations through controlled interfaces.

**User mode** — Restricted execution mode for applications.

**Kernel** — Privileged core of the OS.

**Driver** — Code that manages a device through OS interfaces.

**Follow a simple example**

1. An application calls read on an open device descriptor.
2. The kernel checks the request and dispatches to the driver if appropriate.
3. The driver returns data or waits for completion. The kernel returns a result to the application.

**Watch for this** — Kernel entry does not necessarily cause a scheduler context switch.

#### Visual walkthrough

1. **User mode** — Applications run with restricted privileges. Study cue — Explain this step in your own words before advancing.
2. **Kernel** — The OS kernel manages memory, scheduling and device access. Study cue — Explain this step in your own words before advancing.
3. **System call** — A system call requests a controlled service from the kernel. Study cue — Explain this step in your own words before advancing.
4. **Driver** — A driver implements device-specific operations within the OS interface. Study cue — Explain this step in your own words before advancing.

#### Study notes

**User mode**

Applications run with restricted privileges.

**Kernel**

The OS kernel manages memory, scheduling and device access.

**System call**

A system call requests a controlled service from the kernel.

**Driver**

A driver implements device-specific operations within the OS interface.

#### Worked example

1. An application calls read on an open device descriptor.
2. The kernel checks the request and dispatches to the driver if appropriate.
3. The driver returns data or waits for completion. The kernel returns a result to the application.

#### Code example

```
/* Conceptual walkthrough. Use the diagram and practice task to trace the system. */
```

#### End-of-lesson rapid-fire questions

**Why can't an ordinary application freely access hardware registers?**

The OS and hardware enforce privilege and mapping rules. Access must use an authorized interface.

**Does a system call always change threads?**

No. The same thread can enter the kernel and return to user mode.

#### Practice

Draw the path from an RF application request to a driver and back.

RF connection — Use an RF application as a familiar example. Draw the path from the application through the OS to the device.

Reference — Linux · system call reference https://man7.org/linux/man-pages/man2/syscalls.2.html

## C and low-level foundations

### 05 · Pointers & object lifetime

Trace an address from allocation through ownership and release.

#### Start from the basics

A variable stores a value. A pointer stores an address where an object lives. The object must still exist when you use that address.

**Address** — A location in the program's virtual address space.

**Dereference** — Use *p to access the object that p points to.

**Lifetime** — The period during which an object exists and may be used.

**Follow a simple example**

1. Imagine int x = 7; int *p = &x. The & operator obtains x's address.
2. Reading *p gives 7. Writing *p = 9 changes x to 9.
3. If x is a local variable and its function returns, its lifetime ends. A pointer saved elsewhere cannot safely access it.

**Watch for this** — A non-null pointer can still be dangling. Ask who owns the object and when it is released.

#### Visual walkthrough

1. **Read the declaration** — A pointer holds an address. Its type controls how dereferencing and pointer arithmetic are interpreted. Study cue — Draw the pointer and object as separate boxes.
2. **Follow the address** — Taking &x produces the address of x. Dereferencing is valid only while the object exists and access is permitted. Study cue — Point the arrow at the live object.
3. **Assign an owner** — Agree which component releases each allocation. Borrowed pointers must not outlive their owner. Study cue — Ask who owns a buffer passed to a callback.
4. **End the lifetime** — After free, aliases become dangling. Clear or invalidate handles and synchronize outstanding users before release. Study cue — A null check alone cannot detect a dangling alias.

#### Study notes

**Storage and scope**

A local variable usually has automatic storage duration. Returning its address leaves a dangling pointer after the function returns. Heap allocations survive until freed, subject to ownership rules.

**Pointer arithmetic**

Adding one to a T pointer advances by sizeof(T). One-past-the-end may be formed for an array but cannot be dereferenced.

**Driver connection**

A request buffer can outlive the submitting call. Hold a reference until completion or cancellation has drained all users.

#### Worked example

1. A submit function allocates a 256-byte buffer and queues a callback.
2. If submit frees the buffer immediately, the callback can access freed memory.
3. Transfer ownership to the queued request and release it after completion or synchronized cancellation.

#### Code example

```
#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *p = malloc(3 * sizeof *p);
    if (!p) return 1;
    p[0] = 10; p[1] = 20; p[2] = 30;
    printf("%d\n", *(p + 1)); /* 20 */
    free(p);
    p = NULL;
    return 0;
}
```

#### End-of-lesson rapid-fire questions

**Why is returning &local_variable unsafe?**

The automatic object ceases to exist when the function returns. Return a value, use caller-owned storage, or define an allocation and ownership contract.

**Does setting one pointer to NULL fix all aliases?**

No. Other aliases still refer to freed storage. Coordinate lifetime using ownership, references or synchronization.

#### Practice

Compile the example with cc -Wall -Wextra -fsanitize=address,undefined. Then create a second alias and reason about what happens if it is used after free. Run unsafe experiments only in a disposable user-space test.

RF connection — Your RF build experience can help you trace compiler flags, linked objects and reproducible artifacts.

Reference — C++ reference · language and library https://en.cppreference.com/

### 06 · Bits, registers & masks

Decode a status word and reason about safe register updates.

#### Start from the basics

Computers represent values using bits, each either 0 or 1. A register can pack several status fields into one number.

**Bit** — One binary digit.

**Mask** — A value used to select particular bits.

**Register** — A hardware location with a documented meaning and access rules.

**Follow a simple example**

1. Take status 0b1010 and number bits from the right, starting at 0.
2. To test bit 1, AND with 0b0010. The result is 0b0010, which is nonzero.
3. For ordinary memory, OR with a mask to set a bit. For hardware registers, first check the device specification.

**Watch for this** — Writing back a hardware status word can clear other bits when the register uses write-one-to-clear semantics.

#### Visual walkthrough

1. **Read the word** — A status word packs independent fields into bits. Number bits from the least significant bit, starting at zero. Study cue — Write the value in binary before decoding it.
2. **Build a mask** — Use an unsigned value of the correct width. For bit 1, 1u << 1 produces 0b0010. Study cue — Highlight the single bit selected by the mask.
3. **Test the field** — A bitwise AND isolates selected bits. Compare the result with zero to obtain a Boolean test. Study cue — For a field, mask then shift right.
4. **Respect register semantics** — A read-modify-write can be unsafe for write-one-to-clear or side-effect registers. Follow the hardware specification and use proper MMIO accessors. Study cue — Ask whether writing a one clears a status bit.

#### Study notes

**Common operations**

OR sets bits, AND with a complemented mask clears bits, and XOR toggles bits in ordinary memory. Use parentheses and unsigned operands.

**Field extraction**

For a field at bits 7:4, (v >> 4) & 0xFu extracts four bits. Validate the shift count and field width.

**Hardware caveat**

MMIO registers may have read side effects, reserved bits or write-one-to-clear behavior. Atomic CPU operations on MMIO are generally inappropriate.

#### Worked example

1. For v = 0xB2, binary is 10110010.
2. Bit 1 is set because v & 0x02 equals 0x02. The high nibble is (v >> 4) & 0xF = 0xB.
3. If bit 1 is write-one-to-clear, writing the entire read value may clear other pending events.

#### Code example

```
#include <stdint.h>
#include <stdio.h>
int main(void) {
    uint32_t v = 0xB2u;
    uint32_t field = (v >> 4) & 0xFu;
    int ready = (v & (1u << 1)) != 0;
    printf("field=%u ready=%d\n", (unsigned)field, ready);
    return 0;
}
```

#### End-of-lesson rapid-fire questions

**How do you clear bit 3 in a normal integer?**

Use v &= ~(1u << 3), with a sufficiently wide unsigned type.

**Why can read-modify-write be wrong for a status register?**

Reading may have side effects and writing back ones may clear unrelated write-one-to-clear bits. Use the documented operation.

#### Practice

Decode three fields from a simulated RF status word. Add tests for zero, all ones and the maximum field value.

RF connection — Your RF build experience can help you trace compiler flags, linked objects and reproducible artifacts.

Reference — Linux · device I/O accessors https://docs.kernel.org/driver-api/device-io.html

### 07 · Data structures & complexity

Choose a queue or lookup structure based on access patterns.

#### Start from the basics

A data structure organizes values. Complexity describes how the work grows as the number of values grows.

**Queue** — A first-in, first-out collection.

**O(1)** — Work stays bounded as input size grows.

**Ring buffer** — A fixed array whose positions wrap around.

**Follow a simple example**

1. Use four slots with head and tail initially at 0. Reserve one slot to distinguish full from empty.
2. Insert three requests, advancing head each time. The next head would equal tail, so the ring is full.
3. Remove one request by advancing tail. A new request can now be inserted.

**Watch for this** — A bounded queue needs a defined full policy. A concurrent queue also needs synchronization.

#### Visual walkthrough

1. **Define the workload** — A driver may receive requests faster than hardware completes them. Identify ordering, capacity and allocation constraints. Study cue — Ask whether FIFO order is actually required.
2. **Choose storage** — An array-backed ring gives constant-time enqueue and dequeue in a bounded FIFO. Track full and empty states explicitly. Study cue — Draw head and tail before moving either.
3. **Handle pressure** — When the queue is full, apply backpressure or return an appropriate error. Never overwrite an unconsumed entry. Study cue — Distinguish capacity from average throughput.
4. **Analyze costs** — A hash table can offer expected constant-time lookup, with collision and memory costs. A balanced tree offers logarithmic ordered lookup. Study cue — State worst-case assumptions in an interview.

#### Study notes

**Ring invariants**

With one empty slot, empty means head == tail and full means next(head) == tail. The usable capacity is N-1.

**Complexity**

Array indexing is O(1), searching an unsorted list is O(n), and balanced-tree lookup is O(log n). Constant factors and cache locality matter.

**Concurrency**

The example is single-threaded. A concurrent ring needs a proven synchronization design and memory ordering appropriate to its producers and consumers.

#### Worked example

1. A four-slot ring with one empty slot holds three requests.
2. With head = 3 and tail = 0, next(head) = 0, so enqueue must report full.
3. After consuming slot 0, tail becomes 1 and slot 3 can be filled.

#### Code example

```
#include <stdio.h>
#define N 4
int main(void) {
    int q[N], head = 0, tail = 0;
    for (int i = 0; i < 4; ++i) {
        int next = (head + 1) % N;
        if (next == tail) { puts("full"); break; }
        q[head] = i; head = next;
    }
    while (tail != head) {
        printf("%d\n", q[tail]); tail = (tail + 1) % N;
    }
    return 0;
}
```

#### End-of-lesson rapid-fire questions

**Why leave one slot empty?**

It distinguishes full from empty using only head and tail. A count or generation bit is another design.

**What happens under overload?**

Bound the queue and define backpressure, rejection or dropping policy. Consider latency and fairness.

#### Practice

Extend the ring with a dequeue function. Test wraparound, full, empty and repeated reuse.

RF connection — Your RF build experience can help you trace compiler flags, linked objects and reproducible artifacts.

Reference — C++ reference · language and library https://en.cppreference.com/

### 08 · Build, link & debug symbols

Follow C source through compilation, linking and loading.

#### Start from the basics

A build turns source files into a runnable binary. Compilation and linking solve different parts of that job.

**Object file** — Compiled code and metadata, often with unresolved references.

**Linker** — Combines objects and resolves symbol references.

**Debug symbols** — Metadata that relates machine code to source and types.

**Follow a simple example**

1. Put a declaration of twice() in main.c and its definition in math.c.
2. Compile both files into main.o and math.o. Each compilation can succeed independently.
3. Link both objects. Leaving out math.o can produce an undefined-reference error.

**Watch for this** — A header declaration tells the compiler a function's interface. It does not provide its implementation.

#### Visual walkthrough

1. **Preprocess source** — Headers and macros are expanded before compilation. Declarations describe interfaces and definitions allocate or implement them. Study cue — Check the preprocessed output when macros surprise you.
2. **Compile objects** — A compiler produces object code and relocation records. Debug information maps machine code back to source. Study cue — Compare -O0 with -O2 and -g.
3. **Resolve symbols** — The linker combines objects and libraries. Undefined references indicate missing definitions or linkage mismatches. Study cue — Inspect symbols with nm.
4. **Load and inspect** — A loader maps segments and resolves dynamic dependencies. Kernel modules have their own build and loading rules, including compatibility checks. Study cue — For a module use the matching kernel build system.

#### Study notes

**Translation units**

Each .c file is compiled separately after preprocessing. A header declaration does not supply a function definition.

**Linkage**

static at file scope gives internal linkage. In C++, extern "C" is often needed for C ABI declarations.

**Debugging optimized code**

Optimization can remove variables and inline functions. Preserve exact build IDs and symbols for the binary under investigation.

#### Worked example

1. main.o refers to twice, while math.o defines it.
2. Linking only main.o produces an undefined reference. Link both objects to resolve it.
3. If the crash is in an optimized build, retain the matching binary and debug symbols for the backtrace.

#### Code example

```
/* main.c */
#include <stdio.h>
int twice(int);
int main(void) { printf("%d\n", twice(7)); }
/* math.c: int twice(int x) { return x * 2; } */
/* Build commands are shown in the lab. */
```

#### End-of-lesson rapid-fire questions

**What causes an undefined reference?**

The linker cannot find a matching definition. Check object files, library ordering and language linkage.

**Why keep debug symbols?**

They help map addresses to functions and source lines for the exact binary, including crash dumps.

#### Practice

Create main.c and math.c from the example. Run cc -g -c main.c, cc -g -c math.c, then cc main.o math.o -o demo. Inspect nm on each object and try omitting math.o.

RF connection — Your RF build experience can help you trace compiler flags, linked objects and reproducible artifacts.

Reference — Linux · building external modules https://docs.kernel.org/kbuild/modules.html

### 09 · Algorithms for validation

Select efficient algorithms and explain their complexity and edge cases.

#### Start from the basics

A validation algorithm generates or checks data so you can tell whether a device behaved correctly. Begin with a clear expected result.

**Oracle** — An independent way to determine the expected result.

**Seed** — A starting value that makes a pseudorandom run reproducible.

**Boundary case** — An input near a limit, such as zero or the largest supported size.

**Follow a simple example**

1. Suppose a device doubles each input. Start with [0, 1, 5].
2. Compute the CPU reference [0, 2, 10], run the device and compare each element.
3. If element 2 differs, record the seed, index, input, expected and actual values.

**Watch for this** — A test that uses the same faulty implementation for both paths can miss a bug.

#### Visual walkthrough

1. **Define the input** — State the size, ordering, duplicate behavior and memory constraints of the data. A linear scan works on unsorted input. Study cue — Specify the result for an empty array.
2. **Sort when useful** — Comparison sorting typically costs O(n log n) with an efficient implementation. Sorting pays off when many ordered queries follow. Study cue — Account for sorting cost and whether order must be preserved.
3. **Search by halves** — Binary search maintains a half-open interval [lo, hi). Compare the middle value and discard the half that cannot contain the target. Study cue — Compute mid as lo + (hi - lo) / 2.
4. **Test boundaries** — Check the first, last, missing and duplicate values. State whether the function returns any match or the first match. Study cue — Prove that the search interval shrinks.

#### Study notes

**Complexity**

A linear scan costs O(n). Binary search on a sorted random-access array costs O(log n) per query.

**Invariants**

Maintain a range that contains any possible match. Make progress every iteration and test zero-length input.

**Other structures**

A hash map supports expected O(1) lookup with collision costs. A graph traversal such as BFS can explore dependencies in O(V + E).

#### Worked example

1. Search for 17 in [3, 7, 11, 17, 22] with lo = 0 and hi = 5.
2. mid = 2 gives 11, so lo becomes 3. mid = 4 gives 22, so hi becomes 4.
3. mid = 3 gives 17. The interval shrank on each unsuccessful comparison.

#### Code example

```
#include <stddef.h>
/* Return n when absent. Array must be sorted. */
size_t find(const int *a, size_t n, int x) {
    size_t lo = 0, hi = n;
    while (lo < hi) {
        size_t mid = lo + (hi - lo) / 2;
        if (a[mid] == x) return mid;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return n;
}
```

#### End-of-lesson rapid-fire questions

**When is binary search worthwhile?**

When data is sorted or repeated searches amortize sorting. Include the cost of maintaining order.

**How do you find a dependency cycle?**

Use depth-first traversal with a recursion-stack marker, or a topological sort that detects remaining vertices. State the graph representation.

#### Practice

Implement lower_bound for a sorted array. Test duplicates and an empty array, then explain the loop invariant and O(log n) cost.

RF connection — Your RF build experience can help you trace compiler flags, linked objects and reproducible artifacts.

Reference — C++ · standard algorithms https://en.cppreference.com/w/cpp/algorithm

### 10 · C++ RAII & ownership

Use scoped resource ownership to make low-level error paths reliable.

#### Start from the basics

C++ objects can manage resources such as memory and file handles. RAII ties resource cleanup to an object's lifetime.

**RAII** — Resource acquisition is initialization, a pattern that binds cleanup to destruction.

**Owner** — The object responsible for releasing a resource.

**unique_ptr** — A smart pointer with exclusive ownership.

**Follow a simple example**

1. Create a unique_ptr owning a buffer inside a function.
2. Pass a reference to a helper that reads the buffer while the owner is alive.
3. When the owner leaves scope, its destructor releases the buffer. Moving the unique_ptr transfers ownership.

**Watch for this** — A borrowed raw pointer can outlive its owner. Moving ownership does not make every borrow safe.

#### Visual walkthrough

1. **Acquire a resource** — RAII binds a resource to an object's lifetime. A constructor or factory establishes a valid owner. Study cue — Name the resource and its owner.
2. **Borrow safely** — Pass a reference or non-owning pointer when the callee does not take ownership. Keep the owner alive for the entire use. Study cue — Distinguish an owning handle from a borrowed view.
3. **Handle errors** — Automatic objects are destroyed when their scope exits, including during exception unwinding. Use explicit status checks where exceptions are disabled. Study cue — Follow the early-return path.
4. **Release once** — Move-only owners transfer responsibility without duplicating it. Destructors should not throw. Study cue — Check that asynchronous work finishes before destruction.

#### Study notes

**Unique ownership**

std::unique_ptr owns one object and releases it on destruction. Moving transfers ownership. A raw pointer obtained with get does not extend lifetime.

**Resource wrappers**

File descriptors and other handles can be wrapped in move-only classes with deterministic cleanup. Define invalid states and move behavior carefully.

**Shared ownership**

std::shared_ptr uses reference counting, which can add overhead and cycles. Shared ownership does not make the pointed-to data thread-safe.

#### Worked example

1. A unique_ptr owns an allocated integer and a raw pointer borrows it.
2. Moving the unique_ptr transfers ownership and leaves the original empty.
3. The new owner releases the object at scope exit. A borrowed pointer becomes invalid after that release.

#### Code example

```
#include <memory>
#include <utility>
#include <cstdio>
int main() {
    auto owner = std::make_unique<int>(42);
    int *borrowed = owner.get();
    std::printf("%d\n", *borrowed);
    auto next = std::move(owner);
    // owner is empty; next now owns the int.
    return *next == 42 ? 0 : 1;
}
```

#### End-of-lesson rapid-fire questions

**What does RAII solve on an early return?**

A fully constructed local owner releases its resource when its scope ends.

**Does shared_ptr make the object thread-safe?**

No. It manages lifetime. Concurrent access to the object's data still needs synchronization.

#### Practice

Implement a move-only wrapper for a Linux file descriptor. Test failed open, move construction and destruction. Explain why copying is disabled.

RF connection — Your RF build experience can help you trace compiler flags, linked objects and reproducible artifacts.

Reference — C++ reference · language and library https://en.cppreference.com/

## Operating systems

### 11 · Processes, threads & syscalls

Understand the user/kernel boundary and how a request reaches a driver.

#### Start from the basics

The operating system runs programs and controls access to hardware. A process has an address space, and its threads execute instructions.

**Process** — An execution environment with an address space and resources.

**Thread** — An execution path with its own registers and stack.

**System call** — A controlled request to the kernel, such as read().

**Follow a simple example**

1. An RF application calls read() on a device file descriptor.
2. The kernel checks the request and may dispatch it to a driver.
3. The driver completes or waits for data. The kernel returns a byte count or error to the application.

**Watch for this** — Entering the kernel does not necessarily switch to a different thread.

#### Visual walkthrough

1. **Start in user space** — A process owns a virtual address space and resources. Threads in the process share that address space while keeping separate stacks and execution state. Study cue — Draw two threads inside one process.
2. **Enter the kernel** — A system call uses an architecture-defined entry mechanism. The kernel validates arguments and performs privileged work. Study cue — Trace read(fd, buf, len) across the boundary.
3. **Dispatch the operation** — The VFS resolves a file descriptor to operations. For a device file, driver callbacks may handle the request. Study cue — Ask what happens if the descriptor is invalid.
4. **Return safely** — The kernel returns a result or error. The C library commonly exposes errors through errno. A blocking call may sleep until data is ready. Study cue — Separate a privilege transition from a scheduler context switch.

#### Study notes

**Process versus thread**

A process provides isolation and resource ownership. Threads share code, heap and file descriptors, but each has registers, a stack and scheduling state.

**System calls**

A syscall transfers control to the kernel through a defined interface. The kernel must validate user pointers and permissions before accessing data.

**Context switching**

A scheduler switch saves one task's execution state and restores another. A syscall can return to the same task without switching tasks.

#### Deeper understanding

**What crosses the boundary**

A syscall passes an operation number and arguments through an architecture-specific ABI. The kernel executes on behalf of the calling task. A privilege transition alone does not imply a different task is scheduled.

**Trace a blocking read**

The driver may register a wait and put the task to sleep. An interrupt or worker makes data available and wakes waiters. The read path must recheck its condition after waking.

**Interview cue**

Draw user address space, kernel address space and the device. Explain which validation occurs at each boundary and which operations can sleep.

#### Worked example

1. A diagnostic app calls read on a device descriptor.
2. The kernel validates the descriptor and user buffer and invokes the relevant operation.
3. If data is unavailable, the task may sleep. Completion wakes it, and the read can return bytes or an error.

#### Code example

```
#include <fcntl.h>
#include <unistd.h>
#include <stdio.h>
int main(void) {
    int fd = open("sample.bin", O_RDONLY);
    if (fd < 0) { perror("open"); return 1; }
    char buf[16];
    ssize_t n = read(fd, buf, sizeof buf);
    if (n < 0) perror("read");
    else printf("read %zd bytes\n", n);
    close(fd); return n < 0;
}
```

#### End-of-lesson rapid-fire questions

**Is every syscall a context switch?**

No. It changes privilege level. A task switch occurs only if the scheduler selects a different task.

**What must a driver check on user input?**

Validate size, ranges, permissions and user-memory access using the relevant kernel APIs. Treat all user data as untrusted.

#### Practice

On Linux create sample.bin, compile the example and run strace -e openat,read,close ./demo. Identify library startup calls and your own read.

RF connection — Think of an RF acquisition request crossing the application and driver boundary. Map ownership and wakeups explicitly.

Reference — Linux · system call reference https://man7.org/linux/man-pages/man2/syscalls.2.html

### 12 · Scheduling & latency

Explain runnable tasks, blocking and timing under load.

#### Start from the basics

A CPU core can run a task at a time. The scheduler decides which runnable task gets CPU time.

**Runnable** — Ready to run when a CPU is available.

**Blocked** — Waiting for an event such as device completion.

**Latency** — Elapsed time from a defined start to a defined finish.

**Follow a simple example**

1. A capture thread submits a request and blocks at time 0 ms.
2. The device completes at 4 ms. The thread becomes runnable but waits until 6 ms to run.
3. The observed wait is 6 ms, including 2 ms of scheduling delay after completion.

**Watch for this** — A wakeup makes a task eligible to run. It does not guarantee immediate execution.

#### Visual walkthrough

1. **Queue runnable work** — Runnable tasks can execute when a CPU is available. The scheduler selects among eligible tasks using its scheduling policy. Study cue — Mark which tasks are eligible to run.
2. **Run a task** — A task executes until it blocks, is preempted, yields or finishes. CPU affinity can restrict where it runs. Study cue — Separate wall-clock time from CPU time.
3. **Block on an event** — A task waiting for I/O can sleep. The CPU can run other work during the wait. Study cue — Notice the gap between issuing I/O and completion.
4. **Wake and measure** — Completion makes a task runnable. It may still wait for CPU time. Measure wakeup-to-run delay and tail latency. Study cue — Investigate p99 latency under competing load.

#### Study notes

**State model**

Running, runnable and sleeping are distinct. A sleeping task does not consume CPU while waiting, and wakeup does not guarantee immediate execution.

**Throughput and latency**

Batching can improve throughput while increasing per-request delay. Measure distributions and deadlines alongside average rate.

**Real-time considerations**

Priority and affinity affect interference. A high-priority task waiting on a lower-priority lock holder can suffer priority inversion.

#### Deeper understanding

**Account for time**

End-to-end latency includes execution, queueing, I/O and wakeup delay. CPU time excludes most waiting. Record monotonic timestamps at submission, completion and resumption.

**Investigate a long tail**

If the median is stable but p99 rises, inspect contention, CPU affinity, interrupt load, page faults and queue depth. Compare traces under the same workload.

**Priority inversion**

A high-priority task can wait for a lock held by a low-priority task while medium-priority work runs. Priority inheritance can help for supported locks.

#### Worked example

1. A request starts at 0 ms and I/O completes at 4 ms.
2. The task becomes runnable at 4 ms but runs at 6 ms. Wakeup-to-run delay is 2 ms.
3. If processing ends at 7 ms, end-to-end latency is 7 ms. Measure many samples for tail behavior.

#### Code example

```
#include <stdio.h>
#include <time.h>
int main(void) {
    struct timespec a, b, delay = {0, 10000000};
    clock_gettime(CLOCK_MONOTONIC, &a);
    nanosleep(&delay, NULL);
    clock_gettime(CLOCK_MONOTONIC, &b);
    double ms = (b.tv_sec-a.tv_sec)*1000.0
              + (b.tv_nsec-a.tv_nsec)/1e6;
    printf("elapsed %.3f ms\n", ms);
    return 0;
}
```

#### End-of-lesson rapid-fire questions

**Why can a 10 ms sleep last longer?**

The timer makes the task eligible after the delay, but scheduling and system load can postpone execution. Signals can also interrupt sleep.

**How do you distinguish CPU saturation from I/O wait?**

Inspect CPU utilization, runnable queues, blocked tasks and scheduling traces. Correlate request timestamps with I/O completion.

#### Practice

Measure 100 sleeps on Linux and report median and p99. Compare idle and moderately loaded conditions. Handle interrupted sleeps in a production benchmark.

RF connection — Think of an RF acquisition request crossing the application and driver boundary. Map ownership and wakeups explicitly.

Reference — Linux · system call reference https://man7.org/linux/man-pages/man2/syscalls.2.html

### 13 · Virtual memory & page faults

Translate virtual addresses and explain faults, isolation and memory pressure.

#### Start from the basics

Programs use virtual addresses. The CPU and operating system map those addresses to physical memory in RAM, with permissions for each mapping.

**RAM** — Physical memory holding data currently stored in memory.

**Page** — A fixed-size unit of virtual memory mapping, commonly 4 KiB.

**Page table / TLB** — Page tables hold mappings. The TLB caches recent address translations.

**Page fault** — An exception raised when an access needs OS handling or violates permissions.

**Follow a simple example**

1. With 4 KiB pages, the low 12 bits are the offset. Address 0x12345 has page number 0x12 and offset 0x345.
2. Suppose the page table maps page 0x12 to physical frame 0xAB. The physical address becomes 0xAB345.
3. If the page is not yet mapped, the OS may allocate it on first use. An invalid access may instead signal the process.

**Watch for this** — A TLB miss can be resolved by a page-table walk. A page fault does not always require disk I/O.

#### Visual walkthrough

1. **Split the address** — Virtual addresses contain a virtual page number and an offset. Page size determines the number of offset bits. Study cue — With 4 KiB pages, the offset uses 12 bits.
2. **Check the TLB** — The translation lookaside buffer caches recent translations. A miss may trigger a hardware or software page-table walk. Study cue — A TLB miss is not automatically a page fault.
3. **Check permissions** — Page-table entries describe mappings and access permissions. An absent or disallowed mapping may cause a fault. Study cue — Differentiate demand paging from invalid access.
4. **Resolve or signal** — The OS may allocate a page, load data or perform copy-on-write. An invalid user access can result in a signal. Study cue — A minor fault can be resolved without storage I/O.

#### Study notes

**Address calculation**

For a 4 KiB page, VA 0x12345 has page number 0x12 and offset 0x345. If mapped to frame 0xAB, the physical address is 0xAB345.

**Demand paging**

mmap can reserve virtual space before physical pages are populated. First touch may fault and allocate a page.

**Driver memory**

A user virtual address is not a device DMA address. Pinning and mapping APIs have lifetime and accounting requirements.

#### Deeper understanding

**Translation versus caching**

The MMU translates virtual addresses using page tables, often through a TLB hit. Data caches hold data lines and are a separate mechanism. A TLB miss can be resolved without an OS page fault.

**Protection and sharing**

Page table entries encode permissions. Multiple virtual mappings can refer to the same physical page. Copy-on-write lets processes share pages until a write requires a private copy.

**Practical diagnosis**

A rising resident set can reflect touched pages or caches. Inspect mapping sizes, resident memory and fault counts before concluding there is a leak.

#### Worked example

1. With 4 KiB pages, split 0x12345 into page 0x12 and offset 0x345.
2. A page table mapping to frame 0xAB yields physical address 0xAB345.
3. A missing translation may be resolved by the OS; an invalid access may produce SIGSEGV.

#### Code example

```
#include <sys/mman.h>
#include <stdio.h>
#include <unistd.h>
int main(void) {
    size_t n = (size_t)sysconf(_SC_PAGESIZE);
    char *p = mmap(NULL, n, PROT_READ|PROT_WRITE,
                   MAP_PRIVATE|MAP_ANONYMOUS, -1, 0);
    if (p == MAP_FAILED) return 1;
    p[0] = 42; printf("%d\n", p[0]);
    return munmap(p, n) != 0;
}
```

#### End-of-lesson rapid-fire questions

**What is the difference between a TLB miss and a page fault?**

A TLB miss requires translation lookup. A page fault is an exception caused by a missing or disallowed mapping or another condition requiring OS handling.

**What is copy-on-write?**

Processes can initially share read-only mappings. A write fault causes a private copy when needed.

#### Practice

On Linux compile with cc -D_GNU_SOURCE. Use /usr/bin/time -v to inspect page faults while touching one page at a time in a larger mapping.

RF connection — Think of an RF acquisition request crossing the application and driver boundary. Map ownership and wakeups explicitly.

Reference — Linux · memory management concepts https://docs.kernel.org/admin-guide/mm/concepts.html

### 14 · Files, I/O & device interfaces

Connect file descriptors, buffering and asynchronous I/O to a diagnostic tool.

#### Start from the basics

An application can use a file descriptor to ask the kernel to perform I/O. A device file can connect those operations to a driver.

**File descriptor** — A small integer identifying an open resource in a process.

**Blocking I/O** — A call may wait until progress is possible.

**ioctl** — A device-specific control operation using a defined command and argument.

**Follow a simple example**

1. Open a device file and receive descriptor 3.
2. Call read(3, buffer, 16). The driver may wait for a sample or return available bytes.
3. Check the returned count and errors, then close the descriptor when finished.

**Watch for this** — A successful read can return fewer bytes than requested. Nonblocking behavior depends on the interface.

#### Visual walkthrough

1. **Open a handle** — open returns a file descriptor indexing the process descriptor table. The underlying open file description holds state such as the file offset. Study cue — Remember that dup can share an open file description.
2. **Call an operation** — read and write use the file operations interface. A driver may implement ioctl for device-specific control. Study cue — Define a clear ABI with fixed-width fields and versioning.
3. **Wait or poll** — Blocking I/O can sleep until ready. Nonblocking operations can return EAGAIN. poll or epoll can report readiness when supported. Study cue — Readiness does not guarantee a full transfer.
4. **Close and release** — Closing releases a descriptor. Other references or in-flight work may keep the underlying object alive. Study cue — Trace cleanup on every error path.

#### Study notes

**Partial transfers**

A successful read or write may transfer fewer bytes than requested. Loop appropriately and handle EOF and EINTR.

**ioctl contracts**

Use a stable command definition and validate sizes and user pointers. Compatibility between 32-bit and 64-bit callers can matter.

**Event loops**

poll reports readiness for supported descriptors. A readiness notification can race with another consumer, so nonblocking handling is useful.

#### Worked example

1. A tool requests 100 bytes but read returns 40.
2. Advance the buffer by 40 and request the remaining 60. Handle EOF and EINTR separately.
3. For a nonblocking descriptor, wait for readiness after EAGAIN according to the interface.

#### Code example

```
#include <unistd.h>
#include <errno.h>
/* Read up to n bytes. Return bytes read or -1 on error. */
ssize_t read_full(int fd, char *buf, size_t n) {
    size_t done = 0;
    while (done < n) {
        ssize_t r = read(fd, buf + done, n - done);
        if (r > 0) { done += (size_t)r; continue; }
        if (r == 0) break;
        if (errno == EINTR) continue;
        return -1;
    }
    return (ssize_t)done;
}
```

#### End-of-lesson rapid-fire questions

**What does EAGAIN mean?**

For a nonblocking operation, the resource is temporarily unavailable. Wait for readiness or retry according to the interface.

**Why version an ioctl structure?**

A stable ABI must let old and new applications interpret fields consistently. Define sizes, reserved fields and compatibility rules.

#### Practice

Build a user-space file reader that handles short reads. Test empty files, interrupted calls where practical, and a missing file.

RF connection — Think of an RF acquisition request crossing the application and driver boundary. Map ownership and wakeups explicitly.

Reference — Linux · system call reference https://man7.org/linux/man-pages/man2/syscalls.2.html

## PC & GPU architecture

### 15 · PC architecture & topology

Build a mental map of a modern host with CPU, memory and GPU endpoints.

#### Start from the basics

A PC connects CPU cores, memory and devices through a collection of interconnects. The route data takes affects latency and bandwidth.

**CPU** — Runs general-purpose instructions.

**Memory controller** — Manages access to system DRAM.

**PCIe root complex** — Connects the host hierarchy to PCIe devices.

**Follow a simple example**

1. A CPU reads a buffer in host RAM through its memory subsystem.
2. A discrete GPU may transfer that buffer over PCIe using a DMA engine.
3. On a multi-socket system, a buffer on a remote NUMA node may add traffic and delay.

**Watch for this** — Draw the path and identify the bottleneck before attributing all delay to the GPU.

#### Visual walkthrough

1. **Locate the CPU** — CPU cores execute instructions with private architectural state and caches. The MMU translates virtual addresses. Study cue — Identify the host CPU and its memory domain.
2. **Find host memory** — The memory controller connects the CPU to DRAM. On NUMA systems, a core may access remote memory through an interconnect. Study cue — Draw local and remote memory paths.
3. **Trace PCIe traffic** — A root complex connects the host hierarchy to PCIe endpoints, possibly through switches. A GPU can transfer data with DMA. Study cue — Check negotiated link width and speed.
4. **Locate device memory** — A discrete GPU commonly has its own device memory. Unified virtual addressing does not make all memory equally fast or physically shared. Study cue — Compare host transfers with device-local access.

#### Study notes

**Topology**

A system may contain multiple sockets, PCIe switches and GPUs. Placement affects latency and bandwidth.

**Bandwidth estimate**

A PCIe 4.0 x16 link has roughly 31.5 GB/s theoretical payload-bit capacity per direction after 128b/130b encoding, before protocol overhead.

**Practical inspection**

Use lscpu, numactl --hardware and lspci -t where available. Map device locality before drawing performance conclusions.

#### Deeper understanding

**Follow a transfer**

A discrete GPU connected over PCIe can read or write mapped host buffers using DMA. The path may traverse a root complex and switches. Local device memory has a different bandwidth and latency profile.

**Estimate a ceiling**

PCIe 4.0 uses 16 GT/s per lane. With 128b/130b encoding, x16 gives roughly 31.5 GB/s per direction before transaction overhead. Measure achieved bandwidth and verify negotiated link width.

**Topology matters**

On a multi-socket host, remote NUMA placement can add traffic. Compare local and remote allocations while holding transfer size and concurrency constant.

#### Worked example

1. A GPU sits behind a PCIe switch connected to CPU socket 0.
2. A host buffer allocated on socket 1 may require remote traffic to reach that GPU.
3. Compare local and remote placement with the same transfer size and report the measured bandwidth.

#### Code example

```
/* Read-only Linux inspection commands */
/* lscpu */
/* lspci -t */
/* numactl --hardware */
/* nvidia-smi topo -m   (NVIDIA system, if available) */
```

#### End-of-lesson rapid-fire questions

**What is NUMA?**

Memory access cost depends on the relationship between a CPU and the memory node. Placement and affinity can matter.

**Why might PCIe throughput be below the link rate?**

Encoding, protocol overhead, transfer sizes, contention and host or device limits reduce achieved throughput.

#### Practice

Sketch a CPU, two memory nodes and two GPUs. On an available Linux machine inspect topology with read-only tools and compare the observed paths.

RF connection — Compare host-to-device transfers and latency in an RF instrument with the same concepts in a GPU system. Verify the actual topology.

Reference — NVIDIA · open GPU kernel modules https://github.com/NVIDIA/open-gpu-kernel-modules

### 16 · CPU caches & locality

Reason about cache lines, coherence, memory bandwidth and false sharing.

#### Start from the basics

A CPU cache stores copies of recently used memory in small lines. Nearby or repeated accesses can reuse those lines.

**Cache line** — The unit commonly moved between cache levels, often 64 bytes.

**Temporal locality** — Reusing the same data soon.

**Spatial locality** — Accessing nearby data soon.

**Follow a simple example**

1. Assume a 64-byte cache line and 4-byte integers. One line holds 16 integers.
2. A sequential scan can reuse the line for the next 15 values after the first load.
3. Two cores writing separate counters on the same line can still exchange ownership repeatedly.

**Watch for this** — False sharing can occur even when threads never write the same variable.

#### Visual walkthrough

1. **Start near the core** — Registers hold current operands. Cache hierarchies reduce average access latency by retaining recently used lines. Study cue — Think in cache lines rather than individual bytes.
2. **Exploit locality** — Sequential accesses often reuse a fetched line and enable prefetching. Random accesses can defeat locality. Study cue — Compare row-major and column-major traversal.
3. **Understand coherence** — Coherence coordinates cached copies of a line across cores. Independent variables on one line can cause ownership traffic. Study cue — False sharing can slow threads that never share a variable.
4. **Measure the bottleneck** — A workload may be limited by compute, cache misses or memory bandwidth. Use counters and controlled experiments. Study cue — Change one variable and compare repeated runs.

#### Study notes

**Cache line**

Many current CPUs use 64-byte lines, but verify the target. Cache capacity, associativity and prefetching vary by architecture.

**Coherence and consistency**

Coherence concerns a location or cache line. Memory consistency defines ordering across operations and requires separate reasoning.

**NUMA**

On multi-socket systems, memory access cost depends on placement. First-touch policy and CPU affinity can affect results.

#### Deeper understanding

**A simple calculation**

A 64-byte line holds sixteen 4-byte values. A contiguous scan can reuse the line for the next fifteen values. Confirm the target line size and access pattern.

**False sharing**

Two threads updating different counters on the same coherence line can invalidate each other's cached copies. Padding or per-thread aggregation can reduce traffic.

**Measure carefully**

Use repeated runs, fixed input size and the same compiler options. Compare cycles, cache misses and bandwidth where counters are available.

#### Worked example

1. A row-major 1024 by 1024 array stores adjacent columns next to each other.
2. A row-wise inner loop touches nearby values; a column-wise loop strides by an entire row.
3. Measure both with identical compiler flags and verify equal results before interpreting cache counters.

#### Code example

```
#include <stddef.h>
/* Row-major storage: contiguous inner loop. */
double sum_rows(const double *a, size_t rows, size_t cols) {
    double sum = 0;
    for (size_t r = 0; r < rows; ++r)
        for (size_t c = 0; c < cols; ++c)
            sum += a[r * cols + c];
    return sum;
}
```

#### End-of-lesson rapid-fire questions

**What is false sharing?**

Two cores modify different data on the same coherence line, causing invalidation traffic. Separate frequently written data or change access patterns.

**Why can a sequential scan be faster?**

It uses spatial locality and often benefits from prefetching. Measure with realistic data sizes.

#### Practice

Benchmark row-wise and column-wise sums on a large matrix. Use perf stat on Linux if permitted and report median time with array dimensions.

RF connection — Compare host-to-device transfers and latency in an RF instrument with the same concepts in a GPU system. Verify the actual topology.

Reference — NVIDIA · open GPU kernel modules https://github.com/NVIDIA/open-gpu-kernel-modules

### 17 · PCIe, BARs & MMIO

Map the path from a host driver to a device register.

#### Start from the basics

PCIe connects devices to the host. A device can expose control registers through an address range that the driver maps with appropriate APIs.

**BAR** — A PCI configuration register describing a device address resource.

**MMIO** — Memory-mapped I/O accesses device registers through a mapped address range.

**Doorbell** — A register or mechanism used to notify a device of new work.

**Follow a simple example**

1. The driver discovers a device's memory resource and maps it using platform APIs.
2. It reads a documented status register using the required accessor and width.
3. After preparing a descriptor with the required ordering, it rings a doorbell and waits with a timeout.

**Watch for this** — MMIO is not ordinary RAM. Registers may have side effects and writes may be posted.

#### Visual walkthrough

1. **Discover the device** — PCI enumeration identifies functions and their resources. BARs describe address apertures assigned by platform software. Study cue — Identify vendor and device IDs with lspci on Linux.
2. **Map a resource** — A driver claims the appropriate resource and maps it using kernel APIs. A BAR address is not automatically a usable CPU pointer. Study cue — Distinguish bus address from CPU virtual address.
3. **Access a register** — Use documented accessors such as readl and writel for appropriate MMIO mappings. Width, endianness and ordering matter. Study cue — Check the register specification before writing.
4. **Observe completion** — PCIe writes may be posted. A documented safe readback can be needed to ensure a write has reached the device. Completion of the device operation is a separate event. Study cue — Do not assume a returned write means work finished.

#### Study notes

**PCIe topology**

Endpoints connect through root complexes and possibly switches. Link width and generation influence throughput; transactions have overhead.

**BARs and MMIO**

A BAR describes a device address window. Linux PCI helpers manage resource discovery and mapping. Never dereference raw BAR values as ordinary RAM.

**Ordering**

MMIO accessors and barriers have architecture-specific guarantees. Device documentation governs safe reads, posted writes and polling.

#### Deeper understanding

**Register protocol**

A device register may be read-only, write-only, clear-on-read or write-one-to-clear. The hardware specification determines safe access width and whether a readback is safe.

**Posted writes**

A posted write can be buffered along the path. A documented read from the device can flush posted writes on relevant platforms. Device execution may still be in progress.

**Build a timeout**

When polling a status bit, use a bounded deadline and appropriate sleep or delay for the context. Record the last status and transition to a defined recovery path.

#### Worked example

1. A PCI function exposes a BAR for a control register window.
2. The driver maps the resource and writes a documented doorbell using the appropriate accessor.
3. A safe documented readback may flush a posted write. Poll or wait for the separate completion signal.

#### Code example

```
/* Read-only Linux inspection commands */
/* lspci -nn */
/* lspci -vv -s 01:00.0 */
/* Replace the example BDF with your device address. */
```

#### End-of-lesson rapid-fire questions

**What is a BAR?**

A Base Address Register describes a PCI resource aperture, commonly MMIO. The OS assigns and manages the resource.

**Why might a readback be needed?**

A posted write may still be in transit. A suitable documented read can flush the path; it does not prove the device finished its operation.

#### Practice

On a Linux host, use lspci -nn and lspci -vv -s <BDF> for an owned device. Identify BARs, link width and speed. Avoid raw register writes.

RF connection — Compare host-to-device transfers and latency in an RF instrument with the same concepts in a GPU system. Verify the actual topology.

Reference — Linux · PCI driver guide https://docs.kernel.org/PCI/pci.html

### 18 · DMA & IOMMU

Follow a buffer from CPU memory to device access and back.

#### Start from the basics

DMA lets a device transfer data to or from memory without the CPU copying each byte. The driver must establish a valid device mapping and manage ownership.

**DMA address** — An address the device can use for a mapped buffer.

**IOMMU** — A unit that translates and restricts device memory accesses where configured.

**Mapping** — The API operation that prepares a buffer for device access.

**Follow a simple example**

1. Allocate a suitable buffer and map it for the correct transfer direction. Check mapping errors.
2. Give the device the returned DMA address and follow required synchronization rules.
3. After completion and after the device has stopped accessing the buffer, unmap and release it.

**Watch for this** — A CPU virtual address cannot simply be handed to a device as a DMA address.

#### Visual walkthrough

1. **Allocate a buffer** — The CPU accesses memory through virtual addresses. The allocation must satisfy the DMA API and device constraints. Study cue — Do not hand a CPU pointer directly to hardware.
2. **Map for DMA** — The DMA API returns a device-visible DMA address. An IOMMU may translate it to physical memory and enforce access permissions. Study cue — Track direction, length and mapping errors.
3. **Transfer ownership** — For streaming mappings, obey the API's CPU/device ownership and synchronization rules. Coherent mappings still require ordering for shared descriptors. Study cue — Ask which side is allowed to touch the buffer now.
4. **Complete and release** — Wait for the device to finish or safely stop it, then unmap and free in the correct order. An early free can corrupt memory. Study cue — A timeout alone does not prove DMA stopped.

#### Study notes

**Three address spaces**

CPU virtual, CPU physical and device DMA addresses can differ. Use dma_addr_t and the DMA API to obtain device-visible addresses.

**Coherent versus streaming**

Coherent allocations support shared visibility but do not eliminate ordering requirements. Streaming mappings may require explicit sync operations when ownership changes.

**IOMMU**

An IOMMU translates and restricts device accesses. Mapping lifetime, permissions and invalidation must be managed through the platform APIs.

#### Deeper understanding

**Streaming mappings**

Map with the correct direction and check for errors. If a mapping is reused, follow the DMA API's sync rules when ownership changes. Unmap only after the device has stopped using it.

**Descriptor publication**

A coherent descriptor buffer can still require ordering before setting an ownership bit or ringing a doorbell. Follow the Linux DMA barrier and device MMIO rules for the specific protocol.

**Isolation**

An IOMMU can limit which pages a device may access. It does not automatically make a stale descriptor or premature unmap safe.

#### Worked example

1. A driver maps a 4 KiB receive buffer with DMA_FROM_DEVICE.
2. The returned DMA address is programmed into the device descriptor. The device owns the transfer.
3. After confirmed completion, synchronize or unmap as required before CPU access and release.

#### Code example

```
/* Linux kernel pseudocode: error handling abbreviated. */
dma_addr_t dma = dma_map_single(dev, buf, len, DMA_TO_DEVICE);
if (dma_mapping_error(dev, dma)) return -EIO;
/* Submit dma to hardware using the documented protocol. */
/* Wait for completion or safely quiesce the device. */
dma_unmap_single(dev, dma, len, DMA_TO_DEVICE);
```

#### End-of-lesson rapid-fire questions

**Can a DMA address be cast from a CPU pointer?**

No. Use the DMA mapping API. The IOMMU and platform may assign a different address.

**What is dangerous about freeing after a timeout?**

The device may still access the buffer. Quiesce or reset it and verify completion before unmapping and freeing.

#### Practice

Draw ownership for a receive buffer. Write a cleanup checklist for success, mapping failure, timeout and device removal.

RF connection — Compare host-to-device transfers and latency in an RF instrument with the same concepts in a GPU system. Verify the actual topology.

Reference — Linux · DMA mapping guide https://docs.kernel.org/core-api/dma-api-howto.html

### 19 · GPU execution & memory

Understand the execution model behind compute stress workloads.

#### Start from the basics

A GPU executes many threads organized into groups. In CUDA, a kernel launch creates a grid of thread blocks that run on streaming multiprocessors.

**Thread block** — A group of threads that can cooperate using shared memory.

**Warp** — A group of 32 CUDA threads scheduled together on NVIDIA GPUs.

**Device memory** — Memory accessible to GPU work, with its own access costs.

**Follow a simple example**

1. To process 257 elements with 256 threads per block, launch two blocks.
2. Each thread computes i = blockIdx.x * blockDim.x + threadIdx.x. Only process when i < 257.
3. Synchronize at the intended boundary and compare output against a CPU reference.

**Watch for this** — A kernel launch is often asynchronous. Timing only the launch does not measure completed execution.

#### Visual walkthrough

1. **Launch a grid** — A CUDA kernel launch creates a grid of thread blocks. Each block contains threads with unique indices. Study cue — Map one array element to one logical thread.
2. **Schedule blocks** — Blocks are assigned to streaming multiprocessors subject to resource limits. Threads are grouped into warps for execution. Study cue — A warp on NVIDIA GPUs contains 32 threads.
3. **Use memory levels** — Registers are per-thread; shared memory is shared within a block; global memory is visible across the device. Synchronization scope matters. Study cue — Consider coalesced global accesses by neighboring lanes.
4. **Check results** — A validation workload compares output with an independent reference. Track launch and execution errors, including asynchronous failures. Study cue — Vary sizes around warp and block boundaries.

#### Study notes

**SIMT**

Threads execute in warps. Divergent branches can reduce efficiency when lanes take different paths. Independent thread scheduling does not remove synchronization requirements.

**Memory behavior**

Coalescing combines suitably aligned accesses. Shared-memory bank conflicts and excessive register use can limit performance.

**Validation**

Test irregular lengths, alignment and edge values. Synchronize or use events appropriately before reading results and timing asynchronous work.

#### Deeper understanding

**Index a vector**

For a one-dimensional launch, i = blockIdx.x * blockDim.x + threadIdx.x. Round the grid size up and guard i < n. For 257 elements with 256 threads per block, the second block has one valid element.

**Execution resources**

Streaming multiprocessors schedule warps subject to register, shared-memory and block limits. Higher occupancy alone does not guarantee better performance.

**Check asynchronous errors**

Check launch errors, then synchronize at the intended boundary and check the result. Timing with a CPU clock around only the launch mostly measures submission overhead.

#### Worked example

1. A vector has 257 elements and a block size of 256.
2. Two blocks launch. The second block has one valid element, so guard i < n.
3. Synchronize appropriately, check errors and compare all 257 outputs to the CPU reference.

#### Code example

```
/* CUDA example: compile with nvcc on a CUDA system. */
__global__ void add(const float *a, const float *b, float *c, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) c[i] = a[i] + b[i];
}
/* Launch with ceil(n / 256) blocks, for n > 0. */
/* add<<<(n + 255) / 256, 256>>>(a, b, c, n); */
/* Check cudaGetLastError and cudaDeviceSynchronize. */
```

#### End-of-lesson rapid-fire questions

**What is a warp?**

A group of 32 threads scheduled together on NVIDIA GPUs. Divergence and active masks affect execution.

**Does a kernel launch finish before the host continues?**

Ordinary launches are asynchronous with respect to the host. Use appropriate synchronization and check errors before consuming results.

#### Practice

On a CUDA-capable machine, implement vector add with lengths 1, 31, 32, 33 and 257. Compare to a CPU reference and run Compute Sanitizer memcheck.

RF connection — Compare host-to-device transfers and latency in an RF instrument with the same concepts in a GPU system. Verify the actual topology.

Reference — NVIDIA · CUDA programming guide https://docs.nvidia.com/cuda/cuda-programming-guide/

## Concurrency & Linux drivers

### 20 · Race conditions & atomics

Watch two workers lose an update and repair the shared counter.

#### Start from the basics

A race occurs when the outcome depends on how operations interleave. Shared data needs a synchronization rule.

**Shared state** — Data accessed by multiple threads.

**Atomic operation** — An indivisible operation on an atomic object under the language model.

**Data race** — Conflicting unsynchronized accesses, at least one a write, under the applicable memory model.

**Follow a simple example**

1. Imagine two workers each increment a counter initially equal to 5.
2. Both might read 5 and compute 6 before either writes, losing an update in this illustrative interleaving.
3. Use an atomic fetch-add for an independent counter. In C++, an actual unsynchronized non-atomic data race is undefined behavior.

**Watch for this** — An atomic counter does not automatically protect a related queue or multi-field invariant.

#### Visual walkthrough

1. **Read the shared value** — Two workers can both read 5 before either writes. Increment is conceptually a read, compute and write sequence. Study cue — Record each worker's local value.
2. **Interleave writes** — Both workers write 6. One increment is lost. In C and C++, unsynchronized conflicting non-atomic accesses can be undefined behavior. Study cue — A race can exist even on a single preemptive CPU.
3. **Protect the operation** — A mutex around the entire read-modify-write sequence serializes updates. A suitable atomic fetch-add also makes the increment indivisible. Study cue — Choose a lock when an invariant spans multiple fields.
4. **Verify the invariant** — After two successful increments, the expected result is 7. Stress tests help expose bugs, but passing tests do not prove race freedom. Study cue — Use ThreadSanitizer for supported user-space programs.

#### Study notes

**Data race**

Conflicting accesses to the same memory location, at least one a write, without required synchronization can be undefined behavior in C/C++.

**Atomicity**

An atomic fetch-add protects one read-modify-write operation. It does not automatically protect a larger multi-field invariant.

**Reproduction**

Record inputs, thread counts and scheduling conditions. Use controlled barriers in tests to force relevant interleavings.

#### Deeper understanding

**Interleaving example**

A reads 5, B reads 5, A writes 6, B writes 6. This illustrates a lost update. In C++ an actual unsynchronized non-atomic data race is undefined behavior.

**Choose the invariant**

A fetch-add can protect a single counter. If updating the counter must also update a queue, use synchronization that protects the whole invariant.

**Test limits**

ThreadSanitizer can detect many user-space races in instrumented runs. A clean run cannot establish correctness for every interleaving.

#### Worked example

1. The shared counter starts at 5. Worker A and B each read 5.
2. Both compute 6 and write it back. The final value is 6 in this illustrative interleaving.
3. A properly synchronized fetch-add makes both increments count, giving 7.

#### Code example

```
#include <atomic>
#include <thread>
#include <cstdio>
int main() {
    std::atomic<int> count{5};
    auto work = [&] { count.fetch_add(1, std::memory_order_relaxed); };
    std::thread a(work), b(work);
    a.join(); b.join();
    std::printf("%d\n", count.load()); /* 7 */
}
```

#### End-of-lesson rapid-fire questions

**Is volatile an atomic synchronization mechanism?**

No. C/C++ volatile does not make shared operations atomic or establish inter-thread happens-before.

**When is relaxed atomic increment sufficient?**

When only the counter value matters and no other data is published through it. Lifetime and other invariants still need synchronization.

#### Practice

Compile with c++ -std=c++17 -pthread. Replace the counter with a mutex-protected pair of fields and check their invariant.

RF connection — Use a familiar RF driver request or interrupt as a starting point. State which details depend on the device and Linux context.

Reference — C++ · atomic memory ordering https://en.cppreference.com/w/cpp/atomic/memory_order

### 21 · Condition variables & queues

Understand how a worker sleeps until a request arrives and avoids missed wakeups.

#### Start from the basics

A worker can sleep until a queue has work. A condition variable helps coordinate waiting with changes to shared state.

**Mutex** — A lock that protects a critical section.

**Predicate** — The condition being tested, such as queue is not empty.

**Notification** — A signal that waiting threads should recheck the predicate.

**Follow a simple example**

1. The worker locks the mutex and checks whether the queue is empty.
2. If empty, it waits, atomically releasing the mutex while waiting.
3. The producer locks the mutex, adds work and notifies. The worker reacquires the mutex and rechecks the predicate before taking work.

**Watch for this** — Wakeups can be spurious or another worker may take the item. Always recheck the predicate.

#### Visual walkthrough

1. **Protect the queue** — A mutex protects the queue and its predicate. The producer changes the predicate while holding the mutex. Study cue — Identify the shared state and lock.
2. **Wait on a predicate** — A condition-variable wait atomically releases the mutex while sleeping and reacquires it before returning. Study cue — The predicate is checked while holding the mutex.
3. **Notify a waiter** — After enqueueing, the producer notifies a waiter. Wakeups can be spurious, so the consumer must recheck the condition. Study cue — A notification is not stored as a queued item.
4. **Shut down cleanly** — Set a stopping flag under the same lock and notify all waiters. Join workers before destroying the queue. Study cue — Include shutdown in the wait predicate.

#### Study notes

**Predicate loop**

Use cv.wait(lock, predicate) to recheck shared state after every wakeup. The predicate must be evaluated under the associated mutex.

**Missed wakeups**

A notification without durable state can be missed if no thread is waiting. The protected queue or flag records the condition.

**Shutdown**

Decide whether to drain pending work or discard it. Set the stop flag under lock, notify all and join every worker.

#### Worked example

1. A worker waits while the queue is empty, releasing the mutex during the wait.
2. A producer locks the mutex, pushes 7, unlocks and notifies.
3. The worker reacquires the mutex, checks the predicate and pops 7.

#### Code example

```
#include <condition_variable>
#include <mutex>
#include <queue>
#include <thread>
#include <cstdio>
int main() {
    std::mutex m; std::condition_variable cv;
    std::queue<int> q; bool stop = false;
    std::thread worker([&] {
        std::unique_lock<std::mutex> lock(m);
        cv.wait(lock, [&] { return stop || !q.empty(); });
        if (!q.empty()) { std::printf("%d\n", q.front()); q.pop(); }
    });
    { std::lock_guard<std::mutex> lock(m); q.push(7); }
    cv.notify_one(); worker.join();
}
```

#### End-of-lesson rapid-fire questions

**Why use a predicate with wait?**

Wakeups may be spurious, and another consumer may take the work first. Recheck the state while holding the mutex.

**How do you stop an idle worker?**

Set a stop flag under the mutex, notify all and join the worker before destroying shared state.

#### Practice

Extend the one-shot example into a worker loop with a stop flag. Test shutdown with an empty queue and with pending work.

RF connection — Use a familiar RF driver request or interrupt as a starting point. State which details depend on the device and Linux context.

Reference — C++ · atomic memory ordering https://en.cppreference.com/w/cpp/atomic/memory_order

### 22 · Locks, deadlocks & context

Select a synchronization primitive from the execution context and invariant.

#### Start from the basics

Locks coordinate access to shared resources. A deadlock can occur when tasks each wait for a resource held by another.

**Critical section** — Code that accesses state under a synchronization rule.

**Deadlock** — A cycle of waiting that prevents progress.

**Context** — The execution environment that determines whether sleeping is allowed.

**Follow a simple example**

1. Task A holds lock 1 and waits for lock 2. Task B holds lock 2 and waits for lock 1.
2. Neither can proceed because each needs the other's lock.
3. Define a consistent order for acquiring both locks and keep critical sections bounded.

**Watch for this** — Kernel lock choices depend on context. Sleeping while holding a spinlock is generally invalid.

#### Visual walkthrough

1. **Identify shared state** — List the data protected by each lock and all contexts that access it. A mutex can sleep while waiting. Study cue — State the invariant before selecting a primitive.
2. **Find the cycle** — Task A holds lock 1 and waits for lock 2. Task B holds lock 2 and waits for lock 1. Neither can proceed. Study cue — Draw the wait-for cycle.
3. **Set a lock order** — Acquire locks in a consistent global order and release them in reverse order. Avoid holding locks across uncontrolled callbacks. Study cue — Document the order next to the locks.
4. **Check context** — Hard interrupt context cannot sleep. Use the kernel's appropriate atomic-context locking APIs and account for interrupt reentrancy. Study cue — Consider whether irqsave is needed for a shared lock.

#### Study notes

**Mutex**

A sleeping lock is appropriate in sleepable contexts. Its critical section should be bounded and its ownership clear.

**Spinlocks**

Kernel spinlocks protect short critical sections in appropriate contexts. IRQ handling and PREEMPT_RT behavior require careful API selection.

**Deadlock**

A wait-for cycle can arise across locks, completions or resources. Establish lock ordering and use lockdep in suitable test kernels.

#### Worked example

1. Submit holds lock A and waits for lock B.
2. Cancel holds lock B and waits for lock A. The wait-for graph contains a cycle.
3. Enforce A then B consistently, and check that neither path waits for a completion requiring a held lock.

#### Code example

```
#include <mutex>
struct Pair { std::mutex a, b; int x = 0, y = 0; };
void update(Pair &p) {
    std::scoped_lock guard(p.a, p.b);
    ++p.x; ++p.y;
}
/* C++17 scoped_lock uses deadlock-avoidance locking. */
```

#### End-of-lesson rapid-fire questions

**Why can't a hard IRQ handler take a sleeping mutex?**

It cannot sleep. Defer sleepable work to an appropriate thread or workqueue.

**Does consistent lock order prevent every deadlock?**

It prevents cycles among locks following that order. Other waits and resource dependencies can still deadlock.

#### Practice

Draw the lock graph for a submit and cancel path. Add a test that executes both concurrently and document the ordering.

RF connection — Use a familiar RF driver request or interrupt as a starting point. State which details depend on the device and Linux context.

Reference — Linux · locking guide https://docs.kernel.org/kernel-hacking/locking.html

### 23 · Memory ordering & publication

Understand why a ready flag must publish the data it protects.

#### Start from the basics

Threads can observe memory operations in ways that require explicit ordering. Publishing data means making it safe for another thread to read.

**Release** — An operation that can publish earlier writes to a matching acquire.

**Acquire** — An operation that can observe a release and establish synchronization.

**Happens-before** — An ordering relation used to reason about safe access.

**Follow a simple example**

1. A producer writes a payload, then stores true to an atomic ready flag with release ordering.
2. A consumer loads ready with acquire ordering and observes that release.
3. The earlier payload writes are visible through the synchronization relation, assuming valid lifetime and no conflicting accesses.

**Watch for this** — Relaxed atomics do not publish unrelated plain data. Device ordering needs the relevant DMA or MMIO APIs.

#### Visual walkthrough

1. **Write the payload** — A producer initializes data before making it available. Compilers and CPUs may reorder operations within permitted rules. Study cue — Identify the data and the publication flag.
2. **Publish with release** — A release store can publish earlier writes. A matching acquire load that observes it establishes the required ordering. Study cue — The release operation follows initialization.
3. **Observe with acquire** — When the consumer observes the published value with acquire, earlier producer writes become visible under the language memory model. Study cue — Explain the happens-before edge.
4. **Handle reuse** — A one-shot example is simpler than a reusable queue. Reuse requires additional ownership and synchronization rules. Study cue — Do not assume a flag also protects object lifetime.

#### Study notes

**C++ memory model**

Release/acquire synchronization applies when the acquire reads from the relevant release sequence. Plain data can then be read safely if no conflicting accesses remain.

**Kernel ordering**

Linux uses its own memory model and primitives such as smp_store_release and smp_load_acquire. Consult kernel documentation for exact guarantees.

**Devices**

CPU memory barriers, DMA barriers and MMIO accessors address different ordering domains. Follow the device protocol and DMA API.

#### Deeper understanding

**Happens-before**

The producer writes payload, then performs a release store to ready. An acquire load that reads that release establishes synchronization. The consumer may then read the payload if its lifetime and other accesses are safe.

**Relaxed operations**

Relaxed atomics provide atomicity and per-object modification order. They do not publish unrelated plain data. Use them only when the design does not require that ordering.

**Different domains**

C++ atomics, Linux kernel barriers, DMA barriers and MMIO accessors have different contracts. Match the primitive to the observer and platform.

#### Worked example

1. The producer writes payload = 42, then stores ready = true with release.
2. The consumer loads ready with acquire and observes true from that store.
3. The payload write happens before the consumer read. Reusing the slot needs a new ownership protocol.

#### Code example

```
#include <atomic>
#include <thread>
#include <cstdio>
int main() {
    int payload = 0; std::atomic<bool> ready{false};
    std::thread producer([&] {
        payload = 42; ready.store(true, std::memory_order_release);
    });
    while (!ready.load(std::memory_order_acquire)) std::this_thread::yield();
    std::printf("%d\n", payload);
    producer.join();
}
```

#### End-of-lesson rapid-fire questions

**What does acquire/release guarantee here?**

The acquire that observes the release makes the prior payload write happen before the subsequent read.

**Does a CPU fence flush a PCIe posted write?**

A CPU fence alone does not generally guarantee device completion. Use documented MMIO and device-specific completion protocols.

#### Practice

Explain the example without running it. Then draw a reusable single-producer/single-consumer queue and identify the additional ownership handoffs.

RF connection — Use a familiar RF driver request or interrupt as a starting point. State which details depend on the device and Linux context.

Reference — Linux · memory barriers https://docs.kernel.org/core-api/wrappers/memory-barriers.html

### 24 · Interrupts & deferred work

Follow a device event through an interrupt handler and a sleepable worker.

#### Start from the basics

A device can notify the CPU through an interrupt. The handler performs urgent work and may schedule the rest for a context that can sleep.

**Interrupt** — A notification that invokes an interrupt handler.

**Hard IRQ** — A context with restrictions on blocking and sleeping.

**Deferred work** — Work scheduled for later execution, such as a workqueue job.

**Follow a simple example**

1. An RF device signals that a capture completed.
2. The handler checks and acknowledges the documented interrupt source and records minimal state.
3. A worker processes the completion and wakes the waiting application, with synchronization around shared state.

**Watch for this** — Do not sleep in a hard interrupt handler. Teardown must also drain handlers and deferred work.

#### Visual walkthrough

1. **Receive the interrupt** — A device signals an event, often using MSI or MSI-X on PCIe. The kernel dispatches an interrupt handler. Study cue — Distinguish an interrupt from polling.
2. **Handle urgent work** — A hard IRQ handler identifies the source, acknowledges or masks it according to the device protocol, and records essential state. Study cue — Keep hard IRQ work short and non-sleeping.
3. **Defer the rest** — A threaded IRQ or workqueue can perform suitable longer operations in a sleepable context. Synchronize shared state. Study cue — Consider interrupt storms and batching.
4. **Complete and rearm** — Notify waiting tasks and rearm interrupts as required. During removal, prevent new interrupts and drain deferred work. Study cue — Trace the teardown race with an in-flight handler.

#### Study notes

**Top and bottom halves**

The top half handles urgent interrupt work. Deferred mechanisms differ in whether they may sleep, so choose the correct one.

**MSI-X**

MSI-X can provide multiple interrupt vectors, allowing queues to be associated with distinct vectors subject to hardware and OS support.

**Polling tradeoff**

Polling can reduce wakeup overhead at high rates but consumes CPU. Interrupt moderation reduces overhead while adding latency.

#### Deeper understanding

**Hard IRQ constraints**

A hard interrupt handler runs in an atomic context and cannot sleep. Acknowledge the source as specified, record minimal state and defer sleepable work.

**Completion path**

A worker can update request state and wake a waiting task. Ensure the wait predicate and state changes are synchronized to avoid missed wakeups.

**Teardown**

Disable new submissions and interrupt sources in the device-specific order. Synchronize handlers, cancel or drain work, stop DMA and release state only after users are gone.

#### Worked example

1. A device posts a completion and sends an MSI-X interrupt.
2. The handler acknowledges the event and schedules a worker to perform sleepable processing.
3. Before removal, stop new events and synchronize the handler and worker before freeing their state.

#### Code example

```
/* Conceptual Linux driver pseudocode. */
irqreturn_t handler(int irq, void *data) {
    struct device_state *s = data;
    if (!device_has_event(s)) return IRQ_NONE;
    device_ack_event(s); /* device-specific */
    schedule_work(&s->work);
    return IRQ_HANDLED;
}
/* Teardown must synchronize IRQs and cancel work safely. */
```

#### End-of-lesson rapid-fire questions

**Can a hard IRQ handler block on I/O?**

No. Defer operations that may sleep to a suitable context.

**How do you avoid a use-after-free on removal?**

Stop event sources, synchronize handlers, drain work and DMA, then release state according to the device lifecycle.

#### Practice

Sketch an interrupt-driven completion path and a removal path. Identify every point where work can still reference the device.

RF connection — Use a familiar RF driver request or interrupt as a starting point. State which details depend on the device and Linux context.

Reference — Linux · generic IRQ handling https://docs.kernel.org/core-api/genericirq.html

### 25 · Driver lifecycle & ioctl design

Connect your RF driver experience to robust probe, submit, cancel and removal paths.

#### Start from the basics

A driver manages a device from discovery to removal. Its user interface must define how requests are validated and completed.

**Probe** — The driver initialization path when a device matches.

**ioctl ABI** — The command and data layout shared with user space.

**Teardown** — The ordered process of stopping work and releasing resources.

**Follow a simple example**

1. At probe, acquire resources and initialize device state, handling partial failures.
2. For a control request, validate command, sizes, permissions and user-memory access.
3. At removal, prevent new work, quiesce the device and drain outstanding users before releasing resources.

**Watch for this** — An open file or pending request may outlive device removal. Define reference and error handling.

#### Visual walkthrough

1. **Probe resources** — A PCI driver matches a device, enables resources, maps registers and configures DMA capabilities. Each step can fail. Study cue — Build a reverse-order unwind list.
2. **Expose the interface** — Publish a device interface only after initialization succeeds. Define ownership for per-device and per-open state. Study cue — Separate hardware lifetime from open file lifetime.
3. **Validate requests** — Copy and validate user data with appropriate kernel APIs. Bound sizes, check state and keep references for asynchronous work. Study cue — List malformed inputs and cancellation cases.
4. **Remove safely** — Prevent new work, stop hardware access, synchronize IRQs and workers, and release resources when references permit. Study cue — Ask what an open file sees after unplug.

#### Study notes

**Lifecycle state machine**

Model initializing, ready, stopping and dead states. Gate submissions on state and make error paths release only acquired resources.

**ABI**

Use fixed-width types and explicit versioning or size fields. Avoid exposing kernel pointers. Check integer overflow before allocating.

**Resource management**

Managed resource helpers simplify some cleanup but do not replace quiescing hardware, stopping DMA or draining asynchronous users.

#### Worked example

1. Probe maps registers successfully, but allocation of a request queue fails.
2. Unwind the mapping and earlier resources. Do not publish the device interface.
3. On a later successful probe, validate request length and hold references until completion or cancellation.

#### Code example

```
/* Illustrative userspace ABI structure. */
#include <stdint.h>
struct request_v1 {
    uint32_t size;
    uint32_t flags;
    uint64_t offset;
    uint64_t length;
};
/* Validate size, flags, ranges and overflow in the driver. */
```

#### End-of-lesson rapid-fire questions

**What is the difference between remove and close?**

Remove tears down a device; close drops a file reference. Open handles may remain after device removal.

**How do you validate offset + length?**

Check offset <= capacity and length <= capacity - offset, avoiding overflow in the addition.

#### Practice

Write a lifecycle table for an RF acquisition device. Include probe failure after each resource acquisition, concurrent close and surprise removal.

RF connection — Use a familiar RF driver request or interrupt as a starting point. State which details depend on the device and Linux context.

Reference — Linux · PCI driver guide https://docs.kernel.org/PCI/pci.html

### 26 · Kernel allocation & sleep context

Choose allocation and cleanup strategies that match Linux execution context.

#### Start from the basics

Kernel code allocates memory under different execution constraints. Some allocation paths may sleep while reclaiming memory.

**GFP_KERNEL** — A common allocation flag for contexts where sleeping is allowed.

**GFP_ATOMIC** — A flag used when sleeping is not allowed, with limited reserves and possible failure.

**Reclaim** — The kernel's effort to recover memory for reuse.

**Follow a simple example**

1. A normal driver worker needs a small request structure and can sleep.
2. It may use an appropriate sleepable allocation and check for failure.
3. A hard IRQ cannot use a sleepable allocation. Prefer preallocation or a suitable non-sleeping design.

**Watch for this** — Allocation flags do not guarantee success. Check context and failure paths.

#### Visual walkthrough

1. **Determine context** — A process-context path may sleep when it holds no prohibiting locks. Hard IRQ and other atomic contexts cannot sleep. Study cue — Check the calling context before choosing flags.
2. **Choose allocation** — kmalloc allocates physically contiguous memory for suitable sizes. vmalloc provides virtually contiguous space backed by potentially noncontiguous pages. Study cue — Choose GFP flags according to context and constraints.
3. **Check failure** — Allocation can fail. Propagate errors and unwind previously acquired resources. Validate size multiplication with checked helpers. Study cue — Walk every failure branch.
4. **Release after use** — Use the matching release API and ensure asynchronous users have finished. Device DMA requires the DMA API, not arbitrary physical addresses. Study cue — Separate allocation lifetime from device ownership.

#### Study notes

**Allocation flags**

GFP_KERNEL may sleep and reclaim. GFP_ATOMIC is for contexts that cannot sleep and can still fail. Prefer preallocation when feasible.

**Contiguity**

kmalloc memory is physically contiguous within its allocation constraints. vmalloc addresses are virtually contiguous. Neither alone defines a device DMA address.

**Cleanup**

kfree and vfree match their respective allocation families. Managed resources help with ownership but cannot stop outstanding work.

#### Worked example

1. A probe path in sleepable context allocates an array with kcalloc.
2. If allocation fails, release previously acquired resources and return an error.
3. On removal, drain asynchronous users before freeing the array.

#### Code example

```
/* Linux kernel pseudocode, sleepable context. */
struct sample *p;
p = kcalloc(count, sizeof(*p), GFP_KERNEL);
if (!p) return -ENOMEM;
/* Initialize and use p. */
/* Stop all users before freeing. */
kfree(p);
```

#### End-of-lesson rapid-fire questions

**Why can GFP_KERNEL be wrong in an IRQ handler?**

It may sleep during reclaim. Choose an appropriate non-sleeping design or defer the work.

**Does GFP_ATOMIC guarantee success?**

No. It may fail. Handle allocation failure and consider preallocation.

#### Practice

Review a probe path that allocates three resources. Write the reverse-order unwind for failure at each step and identify any sleepable calls.

RF connection — Use a familiar RF driver request or interrupt as a starting point. State which details depend on the device and Linux context.

Reference — Linux · memory management concepts https://docs.kernel.org/admin-guide/mm/concepts.html

## Stress & hardware validation

### 27 · Design a stress workload

Turn a hardware feature into a measurable, bounded validation experiment.

#### Start from the basics

A stress workload repeatedly exercises a system under controlled pressure. A useful test defines what correctness means and when to stop.

**Workload** — The sequence of operations and inputs sent to the system.

**Oracle** — An independent expected-result check.

**Timeout** — A bound after which the test records failure or an inconclusive result and recovers.

**Follow a simple example**

1. Choose a buffer size, data pattern, duration and number of workers.
2. Run bounded transfers and verify each result against an independent reference.
3. On mismatch, capture the seed and configuration, stop safely and report the first failure.

**Watch for this** — High utilization alone does not demonstrate correctness or complete coverage.

#### Visual walkthrough

1. **Name the feature** — Choose a specific path such as memory transfers, arithmetic or concurrent queues. Define the expected invariant and target configurations. Study cue — A busy GPU alone is not a correctness test.
2. **Generate controlled load** — Vary size, alignment, concurrency and data patterns with a recorded seed. Start small and enforce duration and resource limits. Study cue — Change one dimension at a time when isolating a failure.
3. **Check correctness** — Compare results against a trusted reference or invariant. Account for floating-point tolerance and asynchronous completion. Study cue — A checksum can detect a mismatch but may not locate it.
4. **Capture evidence** — Record seed, versions, device identity, configuration, first failing input and timing. Stop on unsafe temperature or device errors per lab policy. Study cue — Turn a failure into a replayable test.

#### Study notes

**Coverage matrix**

Cross features with boundary sizes, data patterns, concurrency, power states and supported platforms. Prioritize interactions using risk and constrained combinations.

**Correctness and stress**

Separate deterministic functional tests from sustained load and fault-injection tests. A workload should have a clear oracle and bounded resource consumption.

**Safety and reproducibility**

Use approved lab systems, thermal monitoring, timeouts and cleanup. Log device and software versions so another engineer can reproduce the run.

#### Deeper understanding

**Design a test matrix**

Choose feature, sizes, patterns, concurrency, duration and platform as dimensions. Start with boundary cases and pairwise combinations, then add targeted high-risk interactions.

**Define the oracle**

Compute expected values independently where possible. Record the first mismatch and check API status after asynchronous work. Specify numerical tolerances for floating-point operations.

**Separate outcomes**

PASS means the test ran and its checks passed. FAIL means a check failed. UNSUPPORTED, TIMEOUT and infrastructure errors need distinct reporting and cleanup.

#### Worked example

1. Hypothesis: a transfer fails only around a page boundary.
2. Run bounded cases at 4095, 4096 and 4097 bytes with recorded seeds and a reference comparison.
3. On failure save the first mismatching offset, versions and seed. Replay and reduce the case.

#### Code example

```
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
```

#### End-of-lesson rapid-fire questions

**How do you know a stress test passed correctly?**

Validate outputs and invariants against an independent oracle, check errors and verify completion. Utilization alone is insufficient.

**How do you make a random failure reproducible?**

Record the seed, generator version, configuration, input and environment. Preserve the first failing case and minimize it.

#### Practice

Build examples/stress_harness.cpp with c++ -std=c++17 -O2. Run with seed 123, then add --inject to observe a reproducible mismatch. Extend the case matrix and explain how a GPU adapter would change completion and error handling.

RF connection — Translate RF validation habits into bounded GPU workloads, independent checks and reproducible failure reports.

Reference — NVIDIA · Compute Sanitizer https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/

### 28 · Memory validation patterns

Use patterns and boundary cases to detect and localize memory errors.

#### Start from the basics

Memory tests write known values and read them back. Different patterns can expose different classes of errors.

**All zeros / ones** — Patterns that set every tested bit to the same value.

**Alternating pattern** — Values such as 0xAA and 0x55 alternate adjacent bits.

**Address pattern** — A value derived from the location helps detect addressing mistakes.

**Follow a simple example**

1. Write 0xAA to each byte in a test buffer, then read and compare.
2. Repeat with 0x55 and an address-derived pattern using a documented access method.
3. Record the first failing offset and expected and actual values. Repeat under controlled conditions.

**Watch for this** — Caching and memory layout affect what hardware a test exercises. Use supported device test interfaces.

#### Visual walkthrough

1. **Choose patterns** — All-zero, all-one, alternating bits and address-derived patterns reveal different classes of errors. Study cue — Include walking ones and walking zeros.
2. **Write and read** — Write a known pattern to an allocated test buffer, then read it back after the required synchronization. Study cue — Never overwrite memory outside the owned allocation.
3. **Compare at boundaries** — Test sizes near page, cache-line and vector boundaries. Compare each element and record the first failing offset. Study cue — Check empty and partial final blocks.
4. **Localize the mismatch** — Repeat with a smaller range and a different pattern. Preserve expected and actual values plus the configuration. Study cue — Separate a data error from a test-harness bug.

#### Study notes

**Pattern selection**

Alternating 0xAA and 0x55 exercises adjacent bits. Address-derived values can expose aliasing. Patterns alone do not establish physical fault coverage.

**Independent oracle**

Generate expected values independently from the readback path. Avoid relying on the same buggy code to produce both.

**Interpretation**

Record offsets, expected/actual values and repeatability. Device error counters and ECC reports may provide corroborating evidence when available.

#### Worked example

1. Fill a test allocation with index XOR 0xAAAAAAAA.
2. Read each element and compare with the independently calculated expected value.
3. If offset 96 differs, log both values and rerun a smaller range with alternating patterns.

#### Code example

```
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
int main(void) {
    size_t n = 4096;
    uint32_t *p = malloc(n * sizeof *p);
    if (!p) return 1;
    for (size_t i = 0; i < n; ++i) p[i] = (uint32_t)i ^ 0xAAAAAAAAu;
    for (size_t i = 0; i < n; ++i)
        if (p[i] != ((uint32_t)i ^ 0xAAAAAAAAu)) {
            fprintf(stderr, "mismatch at %zu\n", i); free(p); return 1;
        }
    free(p); puts("PASS"); return 0;
}
```

#### End-of-lesson rapid-fire questions

**What might an address-derived pattern reveal?**

Address aliasing or incorrect indexing can cause one location to contain the pattern expected at another.

**Why test 31, 32 and 33 elements?**

Boundary cases reveal off-by-one errors and incorrect handling of partial warps or vector tails.

#### Practice

Extend the example to test 0x00000000, 0xFFFFFFFF, 0xAAAAAAAA and 0x55555555. Inject a mismatch into your own buffer and verify the report.

RF connection — Translate RF validation habits into bounded GPU workloads, independent checks and reproducible failure reports.

Reference — NVIDIA · Compute Sanitizer https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/

### 29 · Compute stress & numerical checks

Design arithmetic tests that distinguish numerical tolerance from real errors.

#### Start from the basics

Compute tests compare calculations with a trusted reference. Floating-point rounding can make exact equality unsuitable.

**Reference** — An independently computed expected result.

**Absolute tolerance** — An allowed fixed difference.

**Relative tolerance** — An allowed difference scaled to the magnitude of the reference.

**Follow a simple example**

1. Suppose the reference is 100.0 and the device returns 100.01.
2. With absolute tolerance 0.001 and relative tolerance 0.0002, a rule using their maximum allows 0.02.
3. The difference 0.01 passes that rule. Define separate handling for NaN, infinity and values near zero.

**Watch for this** — Choose tolerances from the algorithm and precision requirements. A loose threshold can hide defects.

#### Visual walkthrough

1. **Select arithmetic** — Choose operations and ranges that exercise the intended execution units. Include integer boundary values and floating-point edge cases. Study cue — Avoid undefined signed overflow in C.
2. **Control execution** — Vary grid size, block size, memory access and operation mix. Bound runtime and check API errors. Study cue — Separate memory-bound and compute-bound cases.
3. **Build the oracle** — For integers define exact results with explicit overflow semantics. For floats use a justified absolute and relative tolerance. Study cue — Specify NaN, infinity and signed-zero behavior.
4. **Analyze failures** — Capture the smallest input that fails. Check for differences from rounding, fused operations, race conditions or genuine faults. Study cue — Compare against a higher-precision reference when useful.

#### Study notes

**Tolerance**

A common check is abs(actual - expected) <= atol + rtol * abs(expected). Choose tolerances from the operation and precision, and handle non-finite values separately.

**Reproducibility**

Record input seed, compiler options, GPU model, driver and launch dimensions. Floating-point reductions may vary with execution order.

**Stress dimensions**

Mix arithmetic intensity, size and concurrency in a bounded test matrix. Monitor approved power and thermal limits.

#### Worked example

1. For expected 100.0, atol = 0.001 and rtol = 0.0001 give a bound of 0.011.
2. An actual value of 100.005 is within that example bound. A value of 100.1 is outside it.
3. Choose tolerances from the operation and precision, and explicitly classify NaN and infinity.

#### Code example

```
#include <math.h>
#include <stdbool.h>
bool close_enough(double a, double b, double atol, double rtol) {
    if (!isfinite(a) || !isfinite(b)) return a == b;
    return fabs(a-b) <= atol + rtol * fabs(b);
}
/* NaNs fail; matching infinities pass. Use nonnegative tolerances. */
```

#### End-of-lesson rapid-fire questions

**Why is exact equality risky for floating-point reductions?**

Rounding and operation order can produce legitimate differences. Use a justified error bound and explicit special-value rules.

**How would you isolate a GPU mismatch?**

Reproduce with a seed, reduce the input and launch size, compare against an independent reference and check execution errors.

#### Practice

Write a CPU reference for vector add and a tolerance test. If CUDA is available, compare against a GPU implementation and run Compute Sanitizer.

RF connection — Translate RF validation habits into bounded GPU workloads, independent checks and reproducible failure reports.

Reference — NVIDIA · CUDA programming guide https://docs.nvidia.com/cuda/cuda-programming-guide/

### 30 · Manufacturing diagnostics

Translate a hardware feature into a safe diagnostic with clear pass/fail evidence.

#### Start from the basics

A manufacturing diagnostic checks whether a device meets defined conditions during production. Results need to be repeatable and traceable.

**Capability** — A feature the device reports as supported.

**Baseline** — A known reference configuration or result.

**Traceability** — The ability to connect a result to a device, version and test run.

**Follow a simple example**

1. Read the device revision and supported features before selecting a test.
2. Run a bounded check with a versioned interface and record measured results.
3. Report pass, fail, unsupported or timeout with device identity and software versions.

**Watch for this** — An unsupported feature is not a passing test. Preserve enough evidence to reproduce failures.

#### Visual walkthrough

1. **Discover capability** — A pre-beta driver extension may expose a feature before a stable interface exists. Check device revision, firmware and supported capability bits. Study cue — Treat experimental interfaces as versioned and lab-only.
2. **Run preflight** — Check ownership, required privileges, device state and safe operating limits. Select an approved test and timeout. Study cue — Avoid changing shared hardware without coordination.
3. **Classify the result** — Distinguish pass, fail, unsupported, timeout and infrastructure error. Log measured values and thresholds. Study cue — A skipped test must never look like a pass.
4. **Clean up and report** — Restore documented state, release resources and record the exact software versions. Escalate reproducible failures to the relevant team. Study cue — Include steps to reproduce and expected behavior.

#### Study notes

**Diagnostic contract**

Define inputs, preconditions, bounded execution, output schema and cleanup. Distinguish the test verdict from whether the harness ran successfully.

**Product lifecycle**

Early silicon and pre-beta drivers change rapidly. Track feature revisions and use capability checks across development, validation and production.

**Manufacturing**

Factory diagnostics often favor repeatability, coverage, throughput and traceability. Avoid exposing unstable interfaces to normal users.

#### Deeper understanding

**Feature discovery**

Read supported capabilities and hardware revision through documented interfaces. Version pre-beta extensions and reject unsupported combinations explicitly.

**Diagnostic contract**

Specify preconditions, bounded runtime, result fields and recovery behavior. Use a known-good baseline and retain firmware, driver and tool versions.

**Production handoff**

Track coverage, false positives, test duration and reproducibility. A manufacturing result should be traceable to the device and test configuration.

#### Worked example

1. A diagnostic checks a feature flag for a particular device revision.
2. If unsupported, report UNSUPPORTED with the revision. If supported, run a bounded test and record measurements.
3. On timeout, stop or recover through the approved interface, then record cleanup status and evidence.

#### Code example

```
#include <stdio.h>
enum verdict { PASS, FAIL, UNSUPPORTED, TIMEOUT };
const char *name(enum verdict v) {
    switch (v) {
    case PASS: return "PASS"; case FAIL: return "FAIL";
    case UNSUPPORTED: return "UNSUPPORTED";
    case TIMEOUT: return "TIMEOUT";
    }
    return "UNKNOWN";
}
```

#### End-of-lesson rapid-fire questions

**What should happen for an unsupported feature?**

Report unsupported or skipped with a reason. Never claim a pass for a test that did not run.

**What belongs in a diagnostic report?**

Device and firmware IDs, driver and tool versions, test parameters, seed, timing, observed values, verdict and cleanup status.

#### Practice

Design a JSON report schema and a state machine for a simulated feature diagnostic. Include timeout, unsupported and cleanup failure cases.

RF connection — Translate RF validation habits into bounded GPU workloads, independent checks and reproducible failure reports.

Reference — NVIDIA · Compute Sanitizer https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/

## Debugging & interview practice

### 31 · Debugging a large codebase

Build a repeatable investigation from symptom to root cause and regression test.

#### Start from the basics

Debugging means narrowing the gap between expected and observed behavior. Start with a reproducible symptom and collect evidence at each boundary.

**Reproducer** — A small sequence that triggers the issue.

**Hypothesis** — A testable explanation for the symptom.

**Regression** — A change that introduces a previously absent problem.

**Follow a simple example**

1. A capture occasionally times out. Record versions, input and timestamps.
2. Compare application submission, driver acceptance and device completion logs.
3. If submission succeeds but completion is absent, test a specific device or interrupt hypothesis with a controlled experiment.

**Watch for this** — A log line is evidence of an event, not proof of its root cause.

#### Visual walkthrough

1. **Reproduce the symptom** — Record the exact build, hardware, environment, inputs and failure signature. Make a minimal reproducer when possible. Study cue — Capture the first error before later cascading failures.
2. **Localize the layer** — Inspect logs, traces and relevant call stacks. Separate application, runtime, kernel driver, firmware and hardware hypotheses. Study cue — Use known-good configurations as controls.
3. **Test a hypothesis** — Form a falsifiable explanation and change one variable. Inspect the relevant code path and state transitions. Study cue — Use bisect only when the test is reliable.
4. **Verify and communicate** — Add a regression test, repeat across relevant configurations and document evidence. Explain remaining uncertainty. Study cue — Write a concise timeline for the team.

#### Study notes

**Debug tools**

GDB can inspect user-space stacks and memory. Sanitizers detect classes of bugs in instrumented builds. Kernel logs and crash dumps require suitable access and matching symbols.

**Code navigation**

Start at the public entry point, trace callers and ownership, then inspect error paths. Use search and version history to understand intent.

**Failure report**

State expected versus actual behavior, first bad version, reproduction steps and evidence. Separate observations from hypotheses.

#### Deeper understanding

**Read the path**

Start from the failing entry point. Follow calls, ownership, state transitions and error returns. Use symbols that match the failing binary.

**Narrow the boundary**

Compare a minimal reproducer with a known-good build. Check whether the first deviation occurs before submission, in the driver, or after device completion.

**Communicate evidence**

Write expected and observed behavior, versions, reproduction steps, logs and impact. Label hypotheses and record what each experiment ruled out.

#### Worked example

1. A test hangs after submitting its third request.
2. Capture thread stacks and request IDs. Determine whether the completion was never produced or never delivered.
3. Compare with a known-good build, test one hypothesis and add a regression case after the fix.

#### Code example

```
/* Example Linux user-space debugging commands */
/* Build: cc -g -O0 -fsanitize=address,undefined demo.c -o demo */
/* Run:   gdb --args ./demo */
/* GDB:   run, bt, frame 0, info locals */
/* Git:   git bisect start; git bisect bad; git bisect good <rev> */
```

#### End-of-lesson rapid-fire questions

**How do you debug an intermittent hang?**

Capture all thread stacks and wait relationships, inspect timeouts and event progress, then test a specific deadlock or missed-wakeup hypothesis.

**What makes a good bug report?**

A reproducible case, expected and actual results, exact versions, evidence and a clear impact statement.

#### Practice

Create a small buggy program in a disposable directory, capture a sanitizer report, fix it and add a regression test. Practice a two-minute explanation.

RF connection — Prepare a real National Instruments example with the symptom, evidence, your action and the result. Share only information you are allowed to disclose.

Reference — GDB · documentation https://sourceware.org/gdb/current/onlinedocs/gdb/

### 32 · Profiling & performance

Measure bottlenecks with controlled experiments and interpret the numbers.

#### Start from the basics

Profiling measures where time or resources go. Define a workload and metric before changing code.

**Throughput** — Work completed per unit time.

**Tail latency** — A high percentile of request latency, such as p99.

**Bottleneck** — The resource or stage limiting the observed workload.

**Follow a simple example**

1. A test completes 1000 requests in 2 seconds, or 500 requests per second.
2. Measure submission, device execution and completion separately across repeated runs.
3. If the CPU submission stage is saturated, test batching and compare throughput and tail latency.

**Watch for this** — Averages can hide slow requests. Control warm-up, input and system load when comparing runs.

#### Visual walkthrough

1. **Establish a baseline** — Warm up if appropriate, record hardware and software configuration, and repeat measurements. Define the metric and unit. Study cue — Separate setup time from steady-state time.
2. **Profile the workload** — Sample CPU stacks or collect GPU timelines with appropriate tools. Look for idle gaps, stalls and high-cost operations. Study cue — A hot function may be a symptom of its caller.
3. **Test a change** — Change one factor such as batch size or access order. Verify correctness and account for measurement overhead. Study cue — Consider CPU, memory and transfer bottlenecks.
4. **Compare distributions** — Report median and tail latency or throughput over repeated trials. Include variance and regressions. Study cue — Avoid conclusions from a single run.

#### Study notes

**Metrics**

Throughput is work per unit time. Latency is time per operation. Report units and workload size, and distinguish wall time from CPU time.

**GPU timing**

CUDA launches are asynchronous. Use CUDA events or explicit synchronization as appropriate, and distinguish transfer time from kernel time.

**Tools**

Linux perf can sample CPU events where permitted. Nsight Systems provides CPU/GPU timelines; Nsight Compute analyzes GPU kernels. Tool availability depends on platform and permissions.

#### Worked example

1. A batch processes 1,000 items in 20 ms, or 50,000 items/s.
2. A new version takes 18 ms in one run. Repeat trials with the same inputs and validate outputs.
3. Report median and tail times, hardware, compiler settings and whether transfers were included.

#### Code example

```
#include <time.h>
#include <stdio.h>
int main(void) {
    struct timespec a, b;
    clock_gettime(CLOCK_MONOTONIC, &a);
    /* Run the measured operation here. */
    clock_gettime(CLOCK_MONOTONIC, &b);
    double ms = (b.tv_sec-a.tv_sec)*1000.0 + (b.tv_nsec-a.tv_nsec)/1e6;
    printf("%.3f ms\n", ms);
    return 0;
}
```

#### End-of-lesson rapid-fire questions

**Why use a monotonic clock?**

It is suitable for elapsed time and is not affected by wall-clock adjustments.

**How do you establish a real speedup?**

Use equivalent inputs and correctness checks, repeat trials under comparable conditions, and report variation.

#### Practice

Measure a matrix traversal before and after changing loop order. Report dimensions, compiler flags, median time and correctness.

RF connection — Prepare a real National Instruments example with the symptom, evidence, your action and the result. Share only information you are allowed to disclose.

Reference — NVIDIA · Nsight Systems guide https://docs.nvidia.com/nsight-systems/UserGuide/index.html

### 33 · Validation infrastructure & teamwork

Design maintainable tools, test matrices and actionable communication.

#### Start from the basics

Validation infrastructure makes tests repeatable across machines and versions. Good reports help hardware, driver and software teams investigate together.

**Test matrix** — A list of configurations and cases to cover.

**Artifact** — A saved output such as a log, trace or configuration.

**Reproducibility** — The ability to repeat a result with recorded conditions.

**Follow a simple example**

1. Define a matrix of device revisions, driver versions and input sizes.
2. Run each case with a seed and save status, logs and timing under a run identifier.
3. Share a failing case with expected behavior, actual behavior, impact and the next experiment.

**Watch for this** — Separate test failures from infrastructure failures so the responsible team can act.

#### Visual walkthrough

1. **Plan coverage** — Map features to test cases, platforms and lifecycle stages. Define pass/fail/skip criteria and resource budgets. Study cue — Prioritize high-risk interactions.
2. **Run reliably** — Use isolated jobs, timeouts, cleanup and deterministic seeds. Keep test logic separate from device adapters. Study cue — Distinguish test failures from infrastructure failures.
3. **Store evidence** — Version configurations and result schemas. Save logs and artifacts with access controls appropriate to the lab. Study cue — Link each result to a build and device.
4. **Coordinate triage** — Share a concise report with hardware, driver and architecture owners. Agree on the next experiment and ownership. Study cue — Document decisions and follow up on regressions.

#### Study notes

**Layered design**

Separate workload generation, device control, verification and reporting. Mock interfaces allow tests without physical hardware.

**CI and lab scheduling**

Reserve devices, enforce time limits and clean up after failures. Retry infrastructure errors selectively so real failures remain visible.

**Communication**

Explain impact, evidence and uncertainty. A good handoff includes a minimal reproducer, owner and next step.

#### Worked example

1. A test job times out while waiting for a device reservation.
2. Classify it as infrastructure failure, preserving the test and reservation identifiers.
3. If the device test itself mismatches, preserve its seed and output and assign triage to the right owner.

#### Code example

```
#include <cstdio>
#include <vector>
#include <string>
struct Result { std::string test; bool passed; };
int main() {
    std::vector<Result> results{{"pattern", true}, {"bounds", false}};
    int failed = 0;
    for (const auto &r : results) {
        std::printf("%s %s\n", r.test.c_str(), r.passed ? "PASS" : "FAIL");
        failed += !r.passed;
    }
    return failed ? 1 : 0;
}
```

#### End-of-lesson rapid-fire questions

**How would you test a harness without a GPU?**

Use a mock device adapter and inject deterministic success, mismatch, timeout and cleanup errors.

**How do you communicate a cross-team issue?**

Provide impact, reproducible evidence, suspected layer and a concrete next experiment with an owner.

#### Practice

Implement a mock diagnostic runner with JSON output and three tests. Write a short incident handoff for a simulated timeout.

RF connection — Prepare a real National Instruments example with the symptom, evidence, your action and the result. Share only information you are allowed to disclose.

Reference — NVIDIA · Compute Sanitizer https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/

### 34 · Mock interview: GPU validation

Practice a complete design discussion using the requirements in your job description.

#### Start from the basics

A system software interview may ask you to explain a design, its failure modes and how you would verify it. Practice building an answer from assumptions.

**Requirement** — The behavior the proposed system must provide.

**Failure mode** — A way the system can behave incorrectly.

**Trade-off** — A benefit gained at the cost of another property.

**Follow a simple example**

1. Prompt yourself to design a test for a GPU vector operation. Clarify input sizes and precision.
2. Describe input generation, device execution, synchronization and CPU reference comparison.
3. Add boundary sizes, timeouts, reproducible seeds and a failure report. Explain the trade-off between coverage and runtime.

**Watch for this** — State assumptions and ask clarifying questions. Avoid claiming that a synthetic practice prompt is an actual NVIDIA question.

#### Visual walkthrough

1. **Clarify the problem** — Ask which feature, platform, correctness criteria and constraints matter. State assumptions about hardware access and test duration. Study cue — Start with a concise problem statement.
2. **Design the test** — Propose deterministic inputs, boundary cases, controlled load and an independent oracle. Include timeouts and cleanup. Study cue — Explain coverage and expected outputs.
3. **Investigate a failure** — Given a rare mismatch, preserve the seed, narrow the input and compare CPU, GPU and driver evidence. Test one hypothesis at a time. Study cue — Discuss how you would rule out the harness.
4. **Present your experience** — Use an RF-driver example to explain the symptom, investigation, fix and measurable result. Describe your own contribution and collaboration. Study cue — Prepare a two-minute answer and deeper follow-ups.

#### Study notes

**Design prompt**

Design a test for a new GPU memory feature on pre-beta hardware. Cover capability discovery, buffer boundaries, concurrent access, verification, timeout and recovery.

**Systems prompt**

Explain a request from user space through a driver to hardware, including address translation, DMA ownership, interrupt completion and teardown.

**Behavioral prompt**

Prepare a real example of debugging an intermittent RF issue. Describe evidence, alternatives, collaboration and the regression test. Do not invent metrics.

#### Worked example

1. Prompt: validate a new GPU memory feature on early silicon.
2. State capabilities, bounded boundary tests, reference output, timeout and recovery. Explain how to isolate failures.
3. Close with a reproducible report and a real RF-driver story showing your own debugging contribution.

#### Code example

```
/* Whiteboard outline */
/* 1. Clarify requirements and supported configurations. */
/* 2. Generate seeded input and independent expected output. */
/* 3. Submit, wait with timeout, validate and record evidence. */
/* 4. Quiesce safely on failure; release owned resources. */
/* 5. Minimize failures and add a regression test. */
```

#### End-of-lesson rapid-fire questions

**A GPU test fails once in 10,000 runs. What next?**

Preserve the failing input and environment, verify the oracle, isolate concurrency and timing, and build a bounded replay experiment.

**How does RF driver work transfer to this role?**

Use concrete examples of hardware interfaces, build integration, state management, debugging and collaboration. Be explicit about GPU concepts you are still learning.

#### Practice

Run a 30-minute mock interview. Spend 5 minutes clarifying, 10 designing, 10 debugging and 5 summarizing. Score correctness, assumptions, evidence and communication.

RF connection — Prepare a real National Instruments example with the symptom, evidence, your action and the result. Share only information you are allowed to disclose.

Reference — NVIDIA · System Software Engineer JR2030549 https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/System-Software-Engineer_JR2030549

## Role source

https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/System-Software-Engineer_JR2030549

# Rapid-fire interview bank

Original practice questions. Candidate reports are anecdotal and team dependent.

## Memory & virtual memory

1. **What is RAM?**

   Volatile physical memory used for active code and data.

   Follow-up — Does virtual memory add physical RAM? No. It provides address spaces and mappings.

2. **What is a page?**

   A fixed-size unit of virtual memory mapped to a physical frame or another backing state.

   Follow-up — What is a frame? A physical memory unit corresponding to a page size.

3. **What is a page table?**

   A structure describing virtual-to-physical mappings and permissions.

   Follow-up — Is it always one flat array? No. Modern systems commonly use multilevel tables.

4. **What is a TLB?**

   A cache of address translations and associated permissions.

   Follow-up — Does a TLB miss imply a page fault? No. A page-table walk can find a valid mapping.

5. **What is a page fault?**

   An exception on an access requiring OS handling, such as a missing or disallowed mapping.

   Follow-up — Are all faults fatal? No. Demand paging and copy-on-write can be resolved.

6. **What is demand paging?**

   Populating a mapping when it is first accessed.

   Follow-up — What is a minor fault? One resolved without backing-store I/O.

7. **What is a major fault?**

   A fault requiring backing-store I/O in the usual Linux accounting.

   Follow-up — Can a page fault occur without disk access? Yes, for example on first touch of anonymous memory.

8. **What is copy-on-write?**

   Share pages until a write requires a private copy.

   Follow-up — Why is fork often cheap initially? Pages can be shared until modified.

9. **How many offset bits for 4 KiB pages?**

   12, because 4096 equals 2 to the power 12.

   Follow-up — How many virtual pages in 1 GiB? 262144 with 4 KiB pages.

10. **Split address 0x12345 with 4 KiB pages.**

   Virtual page number 0x12 and offset 0x345.

   Follow-up — If the frame is 0xAB, what is the physical address? 0xAB345, assuming the mapping is valid.

11. **What is an address space?**

   The virtual addresses and mappings available to a process.

   Follow-up — Do threads share it? Threads in one process normally share the address space.

12. **What is swapping?**

   Moving eligible memory contents to backing storage to reclaim RAM.

   Follow-up — Is all memory swappable? No. Some pinned and kernel memory cannot be swapped.

13. **What is mmap?**

   An interface to create virtual mappings, including files or anonymous memory.

   Follow-up — Does mmap immediately allocate all RAM? Often no; pages can be populated on demand.

14. **What is fragmentation?**

   Unused space that is hard to reuse due to allocation layout.

   Follow-up — Internal versus external? Internal waste is within allocations; external gaps separate free regions.

15. **What is a huge page?**

   A mapping larger than the base page size.

   Follow-up — What is the trade-off? Greater TLB reach, with allocation and fragmentation trade-offs.

## Caches & CPU architecture

1. **What is the memory hierarchy?**

   Registers, caches, DRAM and backing storage, generally increasing in capacity and latency.

   Follow-up — Is the TLB a data cache? No. It caches translations.

2. **What is a cache line?**

   The unit transferred and tracked by a cache, often 64 bytes on CPUs.

   Follow-up — How many aligned 4-byte integers fit in 64 bytes? 16.

3. **What is temporal locality?**

   Recently used data is likely to be reused soon.

   Follow-up — What is spatial locality? Nearby addresses are likely to be accessed soon.

4. **What is a cache hit?**

   The requested line is present at the relevant cache level.

   Follow-up — What is a miss? The level must obtain the line elsewhere.

5. **What is direct mapping?**

   Each memory line maps to one cache location.

   Follow-up — What is set associativity? A line maps to a set and may occupy one of several ways.

6. **What is a fully associative cache?**

   A line can occupy any cache entry.

   Follow-up — What is the cost? More complex tag lookup and replacement.

7. **What is false sharing?**

   Independent writes to data on one coherence line create invalidation traffic.

   Follow-up — How can you reduce it? Separate frequently written fields or aggregate per thread.

8. **What is cache coherence?**

   Coordination of cached copies of a memory location across cores.

   Follow-up — Does coherence define all ordering? No. Memory consistency is a separate issue.

9. **What is write-back?**

   A modified line can remain dirty in cache until written back.

   Follow-up — What is write-through? Writes propagate to the next level according to the cache policy.

10. **Why is row-major traversal often faster?**

   The inner loop accesses adjacent elements and reuses fetched lines.

   Follow-up — When might it differ? Layout, tiling and compiler optimizations can change results.

11. **What is a pipeline hazard?**

   A dependency or resource conflict that delays instruction progress.

   Follow-up — Name a data hazard. A consumer needs a result not yet available.

12. **What is branch prediction?**

   Predicting control flow to keep the pipeline busy.

   Follow-up — What does a misprediction cost? Speculative work is discarded and the pipeline redirects.

13. **What is NUMA?**

   Memory access cost depends on the CPU and memory node.

   Follow-up — How do you investigate? Measure local versus remote placement with fixed workload and affinity.

14. **Latency versus bandwidth?**

   Latency is time per operation; bandwidth is data per unit time.

   Follow-up — Can bandwidth be high with high latency? Yes, especially with many outstanding requests.

15. **What is a memory controller?**

   Hardware coordinating memory requests to DRAM.

   Follow-up — What affects throughput? Channels, access pattern, contention and timing.

## Processes, scheduling & I/O

1. **Process versus thread?**

   A process owns an address space and resources; threads share process resources and have separate execution state.

   Follow-up — What is per-thread? Registers, stack and scheduling state.

2. **What is a syscall?**

   A controlled entry into the kernel for an OS service.

   Follow-up — Does it always switch tasks? No. The same task can return directly.

3. **What is a context switch?**

   Saving one task state and restoring another.

   Follow-up — What can it cost? Scheduling, cache and translation disruption.

4. **What is a runnable task?**

   A task eligible for CPU execution.

   Follow-up — What is a blocked task? One waiting for an event or resource.

5. **What is preemption?**

   The scheduler can stop a running task to run another.

   Follow-up — Can it happen on one core? Yes.

6. **What is starvation?**

   A task repeatedly fails to obtain a resource.

   Follow-up — How is it different from deadlock? Other tasks can still progress.

7. **What is priority inversion?**

   A high-priority task waits for a resource held by a lower-priority task.

   Follow-up — What can help? Priority inheritance where supported.

8. **What is a file descriptor?**

   A per-process integer referencing an open file description.

   Follow-up — What does dup share? The underlying open file description, including offset.

9. **What is blocking I/O?**

   An operation may sleep until it can make progress.

   Follow-up — What is EAGAIN? A nonblocking operation cannot currently proceed.

10. **What does poll report?**

   Readiness of supported descriptors.

   Follow-up — Does readiness guarantee a full read? No. Handle partial transfers and races.

11. **What is IPC?**

   Communication between processes through mechanisms such as pipes, sockets or shared memory.

   Follow-up — Does shared memory synchronize itself? No.

12. **What is a system call versus a library call?**

   A library function may run entirely in user space or invoke syscalls.

   Follow-up — Is printf always one syscall? No. Buffering and implementation matter.

13. **What is a zombie process?**

   An exited child whose status has not yet been reaped.

   Follow-up — How is it reaped? A parent or designated reaper waits for it.

14. **What is fork?**

   Creating a child process with logically separate address space, commonly using copy-on-write.

   Follow-up — What does exec do? Replaces the current process image.

15. **What is a page cache?**

   Kernel caching of file data in memory.

   Follow-up — Does it guarantee durability? No. Persistence requires the relevant synchronization and storage guarantees.

16. **Why use a monotonic clock?**

   To measure elapsed time without wall-clock adjustments.

   Follow-up — Does sleep guarantee exact wake time? No. Scheduling can delay execution.

## Concurrency & synchronization

1. **What is a data race in C++?**

   Conflicting concurrent accesses to one memory location, at least one write, without required synchronization.

   Follow-up — What is the result? Undefined behavior.

2. **What is a race condition?**

   A result depends on timing or interleaving.

   Follow-up — Can it exist without a C++ data race? Yes, for example a logically incorrect sequence of atomic operations.

3. **What is a mutex?**

   A mutual exclusion lock that may block the waiting thread.

   Follow-up — What does it protect? An invariant or critical section.

4. **What is a spinlock?**

   A lock whose waiters typically spin in appropriate contexts.

   Follow-up — When avoid long spinning? When the holder may be delayed or sleep.

5. **What is a deadlock?**

   A set of tasks cannot progress because of cyclic dependencies.

   Follow-up — How reduce risk? Use a consistent lock order and avoid uncontrolled waits.

6. **What are the four Coffman conditions?**

   Mutual exclusion, hold and wait, no preemption of resources, and circular wait.

   Follow-up — Does lock ordering solve every deadlock? No. Other resource waits can form cycles.

7. **What is an atomic read-modify-write?**

   An indivisible operation such as fetch_add.

   Follow-up — Does it protect multiple fields? Only the operation itself.

8. **What does relaxed atomic ordering guarantee?**

   Atomicity and per-object modification order.

   Follow-up — Does it publish other data? No.

9. **What is release/acquire?**

   A matching release and observing acquire can establish happens-before.

   Follow-up — What must the acquire observe? The release or relevant release sequence.

10. **Does volatile make a counter thread-safe?**

   No. It does not provide atomicity or inter-thread ordering.

   Follow-up — What should you use? A suitable atomic or lock.

11. **What is a condition variable?**

   A wait mechanism used with a mutex and predicate.

   Follow-up — Why recheck the predicate? Wakeups can be spurious or another consumer may take the work.

12. **What is a missed wakeup?**

   A waiter misses a notification because state and waiting are not coordinated.

   Follow-up — How prevent it? Protect the predicate and wait with the associated mutex.

13. **What is a semaphore?**

   A counter controlling access to a limited number of permits.

   Follow-up — How does it differ from a mutex? A mutex has ownership semantics; a semaphore represents permits.

14. **What is lock contention?**

   Multiple tasks compete for a lock.

   Follow-up — How investigate? Measure hold time, wait time and access patterns.

15. **What is an ABA problem?**

   A value changes from A to B and back to A, hiding intervening changes from a comparison.

   Follow-up — Possible mitigation? Version tags or suitable reclamation protocols.

16. **What is a memory barrier?**

   An ordering primitive with a defined scope and contract.

   Follow-up — Does it fix a data race by itself? No. The full synchronization protocol must be correct.

## C & C++ fundamentals

1. **What does static mean at file scope in C?**

   Internal linkage for functions or objects.

   Follow-up — What about a local static? It has static storage duration.

2. **What does const mean?**

   The object cannot be modified through that const-qualified access.

   Follow-up — Can const int* be reassigned? Yes, the pointer can be reassigned.

3. **What is a const pointer?**

   A pointer that cannot be reassigned after initialization.

   Follow-up — Read int* const p. Constant pointer to int.

4. **What does volatile mean?**

   Accesses through volatile-qualified lvalues are observable according to language rules.

   Follow-up — Is it a lock? No.

5. **What is undefined behavior?**

   Behavior for which the language imposes no requirements.

   Follow-up — Examples? Signed overflow, invalid dereference and data races.

6. **What is a dangling pointer?**

   A pointer to storage whose object lifetime has ended.

   Follow-up — Does setting one alias null fix others? No.

7. **What is a memory leak?**

   Allocated storage becomes unreachable without being released.

   Follow-up — How detect it? Use ownership review and tools such as LeakSanitizer where supported.

8. **What is pointer arithmetic?**

   Adding one to a T pointer advances by sizeof(T) within the valid array range.

   Follow-up — Can you dereference one-past-end? No.

9. **What is sizeof?**

   The size of a type or object in bytes.

   Follow-up — Does sizeof a pointer give array length? No.

10. **malloc versus new?**

   malloc allocates raw storage; new also constructs objects and returns a typed pointer.

   Follow-up — How release them? Use free for malloc and delete or delete[] for matching new.

11. **What is RAII?**

   Resource ownership tied to object lifetime.

   Follow-up — Why useful? Destructors release resources on scope exit and unwinding.

12. **What is a unique_ptr?**

   A move-only owning smart pointer.

   Follow-up — Can you copy it? No. Transfer ownership with a move.

13. **What is a shallow copy?**

   Copying fields including pointer values without duplicating referenced resources.

   Follow-up — What can go wrong? Double release or unintended sharing.

14. **What is the rule of five?**

   Consider destructor, copy and move operations for resource-owning types.

   Follow-up — What is preferred when possible? The rule of zero using RAII members.

15. **What is object padding?**

   Unused bytes inserted to satisfy alignment requirements.

   Follow-up — Is struct layout portable as a wire format? No. Define explicit serialization.

16. **What is a virtual destructor for?**

   Safe deletion through a base pointer when the base is polymorphic.

   Follow-up — When is it needed? When objects may be deleted through that base interface.

## C code and bitwise traps

1. **What does 1u << 3 produce?**

   8, with bit 3 set.

   Follow-up — What if shift count equals width? Undefined behavior for the promoted left operand.

2. **How set a bit?**

   v 

   Follow-up — = 1u << bit, with a valid shift count. How clear it?

3. **How test a bit?**

   Check (v & mask) != 0.

   Follow-up — How toggle it? v ^= mask.

4. **How extract bits 7:4?**

   Use (v >> 4) & 0xFu on an unsigned value.

   Follow-up — How validate a field width? Check bounds and avoid shifting by the type width.

5. **What is endianness?**

   Byte order of multibyte values in memory.

   Follow-up — Does it change bit numbering in a register specification? Follow the specification; byte order and field numbering are distinct.

6. **What is integer promotion?**

   Small integer types often promote to int or unsigned int in expressions.

   Follow-up — Why care about masks? Promotions can change width and signedness.

7. **Why avoid signed overflow?**

   It is undefined behavior in C and C++.

   Follow-up — Does unsigned overflow wrap? Yes, modulo 2 to the width.

8. **Why can a <= length loop be wrong?**

   It may access one element past the end.

   Follow-up — What about zero length? A correct half-open loop performs no access.

9. **What does memcpy require?**

   Valid nonoverlapping source and destination ranges.

   Follow-up — What handles overlap? memmove.

10. **What is array decay?**

   In many expressions an array becomes a pointer to its first element.

   Follow-up — Where does it not decay? For example, as the operand of sizeof on an array.

11. **What is a function pointer?**

   A pointer to a function of a compatible type.

   Follow-up — Why use one in a driver? Callbacks and operation tables.

12. **What is a macro risk?**

   Text substitution can evaluate arguments multiple times.

   Follow-up — Alternative? A typed inline function where appropriate.

13. **What is a buffer overflow?**

   A write beyond the destination bounds.

   Follow-up — How guard a length addition? Check length <= capacity - offset after validating offset <= capacity.

14. **What is alignment?**

   A requirement or preference for addresses to be multiples of a boundary.

   Follow-up — Can padding change sizeof a struct? Yes.

15. **What is a use-after-free?**

   Accessing storage after its lifetime ends.

   Follow-up — How investigate? Use AddressSanitizer and trace ownership.

16. **Why is returning a local variable address unsafe?**

   Its automatic lifetime ends on return.

   Follow-up — What can you return instead? A value or a handle with a defined lifetime.

## Linux kernel & drivers

1. **What is kernel space?**

   Privileged execution and memory used by the OS kernel.

   Follow-up — What is user space? Restricted application execution.

2. **What is a character device?**

   A device interface commonly accessed through file operations.

   Follow-up — Which operations are common? open, read, write, ioctl and release.

3. **What is ioctl?**

   A device-specific control interface on a file descriptor.

   Follow-up — What must be validated? Command, sizes, flags, permissions and user data.

4. **What is probe?**

   A driver initialization callback for a matched device.

   Follow-up — What if initialization fails? Unwind acquired resources in reverse order.

5. **What is remove?**

   The device detachment path.

   Follow-up — Can open handles remain? Yes. Gate operations and preserve state until references drain.

6. **What is an interrupt?**

   A signal that causes the CPU to service an event.

   Follow-up — What is polling? Repeatedly checking device state.

7. **Can a hard IRQ handler sleep?**

   No.

   Follow-up — Where put sleepable work? A suitable threaded IRQ or workqueue.

8. **What is a threaded IRQ?**

   An interrupt handling arrangement with a thread for suitable work.

   Follow-up — What must the top half do? Identify and handle urgent source conditions as required.

9. **What is a workqueue?**

   A mechanism to defer work to worker context.

   Follow-up — Can every workqueue callback sleep? Normal worker context can, subject to locking and API constraints.

10. **What does copy_from_user do?**

   Copies user data into kernel memory and returns the number of bytes not copied.

   Follow-up — Can it fail? Yes. Check the return and validate contents.

11. **What is GFP_KERNEL?**

   A sleepable allocation flag combination commonly used in process context.

   Follow-up — Can it fail? Yes.

12. **What is GFP_ATOMIC?**

   An allocation mode for contexts that cannot sleep.

   Follow-up — Does it guarantee memory? No.

13. **kmalloc versus vmalloc?**

   kmalloc provides physically contiguous allocations within its constraints; vmalloc provides virtually contiguous space.

   Follow-up — Does either give a DMA address? No. Use the DMA API.

14. **What is a kernel module?**

   Loadable code extending the running kernel.

   Follow-up — Is the internal ABI stable? Linux does not promise a stable in-kernel module ABI.

15. **What is reference counting?**

   Tracking active owners to determine object lifetime.

   Follow-up — Does a reference protect mutable fields? No. Synchronization is separate.

16. **What must teardown handle?**

   New submissions, in-flight DMA, IRQs, workers and references.

   Follow-up — Does a timeout prove DMA stopped? No. Quiesce or reset safely before releasing memory.

## PCIe, MMIO & DMA

1. **What is PCIe?**

   A point-to-point interconnect carrying transactions between components.

   Follow-up — What is a root complex? The host-side connection to the PCIe hierarchy.

2. **What is a BAR?**

   A PCI configuration register describing a resource aperture.

   Follow-up — Is it directly a CPU pointer? No. Map the resource with platform APIs.

3. **What is MMIO?**

   Accessing device registers through a mapped address space.

   Follow-up — What Linux accessors are common? readl and writel for appropriate mappings.

4. **What is a posted write?**

   A write that can be buffered before reaching the target.

   Follow-up — Does a CPU fence prove device completion? No. Follow device-specific ordering and completion rules.

5. **What is DMA?**

   Device-initiated transfer to or from memory.

   Follow-up — Does the CPU still configure it? Usually yes, through descriptors and control registers.

6. **What is an IOMMU?**

   A translator and protection mechanism for device address spaces.

   Follow-up — Is a DMA address always physical? No.

7. **What is a streaming DMA mapping?**

   A mapping with explicit direction and ownership or synchronization rules.

   Follow-up — What after mapping? Check errors and follow the DMA API before CPU or device access.

8. **What is coherent DMA memory?**

   Memory with coherent CPU/device visibility under the API contract.

   Follow-up — Does it eliminate ordering barriers? No.

9. **What is a descriptor ring?**

   A bounded array of work or completion entries reused cyclically.

   Follow-up — What prevents overwrite? Correct head/tail ownership and synchronization.

10. **What is a doorbell?**

   A device notification that work is available.

   Follow-up — What must precede it? Descriptor publication according to the device protocol.

11. **What is MSI-X?**

   Message-signaled interrupts supporting multiple vectors.

   Follow-up — Why multiple vectors? Queues can be distributed across CPUs where supported.

12. **What is PCIe link width?**

   The number of active lanes, such as x16.

   Follow-up — Can it negotiate lower? Yes. Check the actual link state.

13. **What limits transfer throughput?**

   Link rate, protocol overhead, memory bandwidth and workload size.

   Follow-up — How measure it? Divide transferred bytes by synchronized elapsed time.

14. **What is pinning memory?**

   Keeping pages available for a defined use, often involving DMA.

   Follow-up — Is pinning free? No. It affects memory management and requires proper lifetime handling.

15. **What is an interrupt storm?**

   An excessive rate of interrupts consuming CPU time.

   Follow-up — How investigate? Check source acknowledgment, moderation and event rate.

16. **What is PCI enumeration?**

   Discovering functions and assigning or recording resources.

   Follow-up — What identifies a function? Its bus, device and function address.

## GPU & compute architecture

1. **What is a GPU suited for?**

   High-throughput parallel work with many independent operations.

   Follow-up — Is every task faster on a GPU? No. Serial work and transfer overhead can dominate.

2. **What is a CUDA grid?**

   The collection of blocks launched for a kernel.

   Follow-up — What is a block? A group of threads with block-level cooperation.

3. **What is a warp?**

   A group of 32 CUDA threads on NVIDIA GPUs.

   Follow-up — What is divergence? Lanes take different control-flow paths, potentially reducing efficiency.

4. **What is an SM?**

   A streaming multiprocessor executing scheduled GPU work.

   Follow-up — What limits resident blocks? Registers, shared memory and architectural limits.

5. **What is global memory?**

   Device memory accessible across the GPU execution context.

   Follow-up — Is it low latency? Generally higher latency than registers or shared memory.

6. **What is shared memory?**

   On-chip memory shared by threads in a block.

   Follow-up — What is a bank conflict? Multiple accesses contend for a bank under the architecture's rules.

7. **What is coalescing?**

   Combining suitable neighboring lane accesses into fewer memory transactions.

   Follow-up — What pattern helps? Adjacent lanes accessing adjacent aligned elements.

8. **What is occupancy?**

   The fraction of supported resident warps active on an SM.

   Follow-up — Does maximum occupancy guarantee speed? No.

9. **What is a CUDA stream?**

   An ordered sequence of operations submitted to a device.

   Follow-up — Do separate streams always overlap? No. Dependencies and hardware resources matter.

10. **Are kernel launches synchronous?**

   Ordinary CUDA launches are asynchronous with respect to the host.

   Follow-up — When check execution errors? At an appropriate synchronization boundary.

11. **Why guard the last block?**

   The grid can contain more threads than elements.

   Follow-up — What is the guard? Check the global index is less than n.

12. **What is unified virtual addressing?**

   A unified virtual address space convention for supported host/device allocations.

   Follow-up — Does it imply equal access speed? No.

13. **What is managed memory?**

   Memory managed for access by CPU and GPU under CUDA's migration rules.

   Follow-up — What can hurt performance? Page migration and access patterns.

14. **How time GPU work?**

   Use appropriate CUDA events or synchronization for the intended interval.

   Follow-up — What does CPU launch timing measure? Often submission overhead.

15. **What is arithmetic intensity?**

   Operations per byte transferred.

   Follow-up — Why useful? It helps reason about compute versus bandwidth limits.

16. **What does Compute Sanitizer help find?**

   Classes of device memory and synchronization errors depending on the tool.

   Follow-up — Does a clean run prove correctness? No.

## Validation & diagnostics

1. **What is a stress test?**

   A bounded workload designed to exercise a target under demanding conditions.

   Follow-up — Does high utilization prove correctness? No. Check an independent oracle.

2. **What is a test oracle?**

   A method to determine expected results.

   Follow-up — Why independent? Shared bugs can hide mismatches.

3. **What is a reproducible seed?**

   A recorded value initializing a deterministic generator.

   Follow-up — What else record? Generator version, input, device and software versions.

4. **What boundary sizes matter?**

   Zero, one, and values around page, vector, warp and block boundaries.

   Follow-up — Why 31, 32, 33? They exercise a 32-thread warp boundary.

5. **How test memory integrity?**

   Write known patterns, read back and compare with expected values.

   Follow-up — Name patterns. Zeros, ones, alternating bits and address-derived values.

6. **What is silent data corruption?**

   Incorrect data without a reported error.

   Follow-up — How detect it? Independent output checks and appropriate error counters.

7. **What is a false positive?**

   A test reports failure without a product defect.

   Follow-up — How reduce it? Validate the harness, thresholds and environment.

8. **What is a flaky test?**

   A test that inconsistently passes under similar conditions.

   Follow-up — What first? Capture seeds, timing, environment and first failure.

9. **What is a diagnostic preflight?**

   Checks for capability, ownership, limits and prerequisites.

   Follow-up — Unsupported versus pass? Report unsupported separately.

10. **What is a timeout?**

   A deadline exceeded without expected completion.

   Follow-up — Is it automatically a hardware failure? No. Check infrastructure, scheduling and device state.

11. **How handle a mismatch?**

   Record first offset, expected and actual values, seed and versions.

   Follow-up — What next? Replay and minimize the failing case.

12. **What is fault injection?**

   Deliberately introducing a controlled fault to test detection or recovery.

   Follow-up — Where run it? In an approved isolated test environment.

13. **What is a regression test?**

   A test protecting previously fixed behavior.

   Follow-up — What makes it useful? A minimal reproducible case with a clear oracle.

14. **What is a coverage matrix?**

   A map of features, configurations and test cases.

   Follow-up — How prioritize? Risk, boundaries and important interactions.

15. **What is a pre-beta driver extension?**

   An evolving interface used for early feature validation.

   Follow-up — How handle changes? Version it and check capabilities.

16. **What belongs in a bug handoff?**

   Expected and actual behavior, reproduction, versions, evidence and impact.

   Follow-up — What about hypotheses? Label them separately from observations.

## Debugging, builds & performance

1. **What is a backtrace?**

   A chain of active function frames.

   Follow-up — Why need symbols? To map addresses to functions and source.

2. **What does a debugger breakpoint do?**

   Stops execution at a specified condition or location.

   Follow-up — What is a watchpoint? Stops on access or change to a watched location, depending on support.

3. **What is a core dump?**

   A snapshot of process state on termination.

   Follow-up — What must match it? The binary and debug symbols.

4. **What does ASan detect?**

   Many out-of-bounds and use-after-free errors.

   Follow-up — Does it catch all bugs? No.

5. **What does TSan detect?**

   Many data races in instrumented programs.

   Follow-up — What is its limitation? It observes executed paths and adds overhead.

6. **What is a compiler versus linker error?**

   Compilation checks or translates source; linking resolves symbols and relocations.

   Follow-up — What is undefined reference? A required definition was not found.

7. **What is an object file?**

   Compiled code and data with symbols and relocations.

   Follow-up — What does nm inspect? Symbol information.

8. **What does optimization do to debugging?**

   Inlining and variable elimination can obscure source-level state.

   Follow-up — What helps? Keep matching debug information and inspect disassembly.

9. **What is git bisect?**

   A search for the first bad revision using good/bad tests.

   Follow-up — What if the test is flaky? Stabilize it or results can mislead.

10. **What is a profiler?**

   A tool measuring where time or resources go.

   Follow-up — What is sampling? Periodic observation of execution state.

11. **What is p99 latency?**

   The value at or below which roughly 99 percent of samples fall.

   Follow-up — Why report it? It exposes tail behavior.

12. **What is a baseline?**

   A reference measurement under recorded conditions.

   Follow-up — How compare fairly? Use equivalent inputs, repeated trials and correctness checks.

13. **What is a race reproducer?**

   A test that makes a timing issue observable.

   Follow-up — Can stress alone prove absence? No.

14. **What is a build ID?**

   An identifier for a particular binary build.

   Follow-up — Why record it? To match logs, symbols and artifacts.

15. **What is a performance bottleneck?**

   The resource or stage limiting the target metric.

   Follow-up — How verify it? Measure and change one factor at a time.

16. **What is a minimal reproducer?**

   The smallest reliable case showing the failure.

   Follow-up — Why useful? It narrows hypotheses and supports regression testing.

## Practical system scenarios

1. **A device stops completing requests. First check?**

   Trace submission, descriptor visibility, doorbell, device state and completion delivery.

   Follow-up — What evidence first? Request IDs, timestamps and first error.

2. **A driver crashes after close. Likely concern?**

   An in-flight callback or DMA using freed state.

   Follow-up — How investigate? Trace references and teardown ordering.

3. **A test passes at 32 elements but fails at 33. Why?**

   Suspect partial-block bounds or tail handling.

   Follow-up — How verify? Test 31, 32, 33 and inspect indices.

4. **A GPU test fails once in 10000 runs. Next step?**

   Preserve seed and versions, then build bounded replay and isolate timing.

   Follow-up — Could the harness be wrong? Yes. Verify the oracle independently.

5. **RAM usage rises after each run. Is it a leak?**

   Check live allocations, mappings, caching and retained references.

   Follow-up — What experiment? Repeat with fixed inputs and measure after cleanup.

6. **A device reads stale descriptors. What inspect?**

   Ownership transfer, DMA synchronization and ordering before notification.

   Follow-up — Will volatile fix it? No.

7. **A thread waits forever after notification. What inspect?**

   Predicate, mutex, shutdown and notification ordering.

   Follow-up — What capture? All thread stacks and queue state.

8. **A PCIe transfer is slow. What check?**

   Negotiated link speed and width, transfer size, topology and contention.

   Follow-up — How isolate? Compare fixed-size transfers with controlled placement.

9. **A process segfaults on first access. What inspect?**

   Address, permissions, mapping and object lifetime.

   Follow-up — Is every page fault a segfault? No.

10. **A diagnostic reports unsupported hardware. Pass?**

   No. Record unsupported with capability and revision.

   Follow-up — Why separate it? Coverage must remain accurate.

11. **A register has write-one-to-clear bits. Safe RMW?**

   A generic read-modify-write may clear unrelated events. Follow the specification.

   Follow-up — What alternative? Use the documented clear operation.

12. **A stress run overheats a lab device. Action?**

   Stop according to lab policy, preserve evidence and notify the owner.

   Follow-up — How prevent recurrence? Set approved limits and monitoring.

13. **Two builds differ in performance. What compare?**

   Same workload, flags, device state, warmup and repeated measurements.

   Follow-up — What report? Distribution and correctness.

14. **A firmware change breaks boot. How triage?**

   Identify the last successful stage, capture logs and compare a known-good build.

   Follow-up — What next? Test one change at a time with the firmware owner.

15. **How explain your RF experience?**

   Describe a real driver or build issue, evidence, your action and result.

   Follow-up — What if details are confidential? Use a sanitized example and disclose only permitted information.

16. **How design a diagnostic tool?**

   Define capabilities, bounded execution, independent checks, result schema and cleanup.

   Follow-up — What failures distinguish? Product failure, timeout, unsupported and infrastructure error.

## Memory & hardware calculations

1. **How many offset bits for 2 MiB pages?**

   21, since 2 MiB equals 2 to the power 21 bytes.

   Follow-up — For 4 KiB? 12.

2. **Split 0xABCDEF with 4 KiB pages.**

   VPN 0xABC and offset 0xDEF.

   Follow-up — Frame 0x123 maps it to? 0x123DEF.

3. **How many 4 KiB pages cover 8 GiB?**

   2097152, assuming binary units.

   Follow-up — Formula? 8 × 2^30 divided by 2^12.

4. **How large is a flat table for 32-bit VA, 4 KiB pages, 4-byte PTEs?**

   2^20 entries × 4 bytes = 4 MiB.

   Follow-up — Why multilevel? Avoid allocating all entries for sparse spaces.

5. **A 64 KiB cache has 64-byte lines. How many lines?**

   1024 lines.

   Follow-up — At 4 ways, how many sets? 256 sets.

6. **For 64-byte lines, how many line offset bits?**

   6 bits.

   Follow-up — For 256 sets, index bits? 8 bits in a simple power-of-two indexing model.

7. **A cache hit takes 2 ns, miss total 80 ns, hit rate 95%. Average?**

   0.95 × 2 + 0.05 × 80 = 5.9 ns.

   Follow-up — What assumption? The miss time is total access time, not an extra penalty.

8. **A 1 GiB transfer takes 0.25 s. Bandwidth?**

   4 GiB/s, about 4.29 GB/s.

   Follow-up — Why distinguish units? GiB is binary and GB is decimal.

9. **PCIe 4.0 x16 theoretical one-direction rate?**

   16 GT/s × 16 × 128/130 ÷ 8 ≈ 31.5 GB/s before protocol overhead.

   Follow-up — Is this measured throughput? No.

10. **A kernel has 257 items and 256 threads per block. Blocks?**

   2 blocks.

   Follow-up — Valid threads in second block? 1.

11. **A 1000-item batch takes 20 ms. Throughput?**

   50000 items/s.

   Follow-up — Is latency 20 microseconds per item? That is average time per item for throughput, not necessarily individual latency.

12. **A 4-byte array has stride 16 bytes. Lines for 16 elements?**

   With aligned start and 64-byte lines, four lines.

   Follow-up — Contiguous 16 elements? One aligned line.

13. **A 32-bit unsigned value is 0xF0. Shift right by 4?**

   0x0F.

   Follow-up — Mask low nibble? 0xF.

14. **A 32-bit mask for bits 7 through 4?**

   0xF0u.

   Follow-up — Why use unsigned? Defined bitwise and shift behavior.

15. **A buffer has capacity 100, offset 80 and length 30. Valid?**

   No. Length exceeds capacity minus offset, which is 20.

   Follow-up — Why subtract? Avoid overflow in offset + length.

16. **A test passes 999 of 1000 times. Failure rate?**

   0.1 percent observed.

   Follow-up — Does that prove the true rate? No. It is a sample estimate.

## C++ output and reasoning

1. **What does sizeof(int) guarantee?**

   Size in bytes, commonly 4, implementation dependent. The language guarantees a minimum range, not a specific byte count.

   Follow-up — Is a byte always 8 bits? C and C++ permit other CHAR_BIT values.

2. **int a[4]; inside its scope, sizeof(a)/sizeof(a[0])?**

   4.

   Follow-up — After passing a as an int* parameter? It no longer gives the array length.

3. **int x=5; int* p=&x; *p=9; x?**

   9.

   Follow-up — What is p? The address of x.

4. **const int* p points to x. Can p point elsewhere?**

   Yes, unless p itself is const.

   Follow-up — Can you write through p? No.

5. **int* const p points to x. Can p be reassigned?**

   No.

   Follow-up — Can *p change? Yes if x is writable.

6. **int a=1; int b=a++; a and b?**

   a is 2, b is 1.

   Follow-up — What does ++a yield? The incremented value.

7. **What is the value of 5/2 in C++ integer arithmetic?**

   2.

   Follow-up — For 5.0/2? 2.5.

8. **What is 1u << 5?**

   32 on implementations with at least 6 unsigned bits.

   Follow-up — Is 1 << 31 always safe? Check type width and language rules; use an appropriate unsigned type.

9. **Can i++ + i++ be relied upon in C++17?**

   No. The modifications are unsequenced for this expression.

   Follow-up — How fix? Separate operations into statements.

10. **What is the lifetime of a temporary bound to a local const reference?**

   It is commonly extended to the reference lifetime, with exceptions.

   Follow-up — Does returning a reference extend it indefinitely? No.

11. **What happens when a unique_ptr is moved?**

   The destination owns the object and the source becomes empty.

   Follow-up — Can both delete it? No.

12. **A base destructor is nonvirtual. Delete derived via base pointer?**

   Generally undefined behavior when dynamic and static types differ.

   Follow-up — Fix? Use an appropriate virtual destructor for polymorphic deletion.

13. **What does vector reallocation invalidate?**

   Pointers, references and iterators into the old storage.

   Follow-up — Does reserve change size? No.

14. **What does unordered_map rehash invalidate?**

   Iterators, while references and pointers to elements remain valid.

   Follow-up — Can insertion trigger rehash? Yes.

15. **What is the danger of printf format mismatch?**

   Undefined behavior for incompatible arguments.

   Follow-up — Print size_t in C? Use %zu.

16. **What is a noexcept promise?**

   An exception escaping the function triggers termination.

   Follow-up — Why useful for moves? Containers can use nonthrowing moves during reallocation.