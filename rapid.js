// Original practice questions informed by public reports and the role description.
const rapidGroups = [
["Memory & virtual memory",`What is RAM?|Volatile physical memory used for active code and data.|Does virtual memory add physical RAM?|No. It provides address spaces and mappings.
What is a page?|A fixed-size unit of virtual memory mapped to a physical frame or another backing state.|What is a frame?|A physical memory unit corresponding to a page size.
What is a page table?|A structure describing virtual-to-physical mappings and permissions.|Is it always one flat array?|No. Modern systems commonly use multilevel tables.
What is a TLB?|A cache of address translations and associated permissions.|Does a TLB miss imply a page fault?|No. A page-table walk can find a valid mapping.
What is a page fault?|An exception on an access requiring OS handling, such as a missing or disallowed mapping.|Are all faults fatal?|No. Demand paging and copy-on-write can be resolved.
What is demand paging?|Populating a mapping when it is first accessed.|What is a minor fault?|One resolved without backing-store I/O.
What is a major fault?|A fault requiring backing-store I/O in the usual Linux accounting.|Can a page fault occur without disk access?|Yes, for example on first touch of anonymous memory.
What is copy-on-write?|Share pages until a write requires a private copy.|Why is fork often cheap initially?|Pages can be shared until modified.
How many offset bits for 4 KiB pages?|12, because 4096 equals 2 to the power 12.|How many virtual pages in 1 GiB?|262144 with 4 KiB pages.
Split address 0x12345 with 4 KiB pages.|Virtual page number 0x12 and offset 0x345.|If the frame is 0xAB, what is the physical address?|0xAB345, assuming the mapping is valid.
What is an address space?|The virtual addresses and mappings available to a process.|Do threads share it?|Threads in one process normally share the address space.
What is swapping?|Moving eligible memory contents to backing storage to reclaim RAM.|Is all memory swappable?|No. Some pinned and kernel memory cannot be swapped.
What is mmap?|An interface to create virtual mappings, including files or anonymous memory.|Does mmap immediately allocate all RAM?|Often no; pages can be populated on demand.
What is fragmentation?|Unused space that is hard to reuse due to allocation layout.|Internal versus external?|Internal waste is within allocations; external gaps separate free regions.
What is a huge page?|A mapping larger than the base page size.|What is the trade-off?|Greater TLB reach, with allocation and fragmentation trade-offs.`],
["Caches & CPU architecture",`What is the memory hierarchy?|Registers, caches, DRAM and backing storage, generally increasing in capacity and latency.|Is the TLB a data cache?|No. It caches translations.
What is a cache line?|The unit transferred and tracked by a cache, often 64 bytes on CPUs.|How many aligned 4-byte integers fit in 64 bytes?|16.
What is temporal locality?|Recently used data is likely to be reused soon.|What is spatial locality?|Nearby addresses are likely to be accessed soon.
What is a cache hit?|The requested line is present at the relevant cache level.|What is a miss?|The level must obtain the line elsewhere.
What is direct mapping?|Each memory line maps to one cache location.|What is set associativity?|A line maps to a set and may occupy one of several ways.
What is a fully associative cache?|A line can occupy any cache entry.|What is the cost?|More complex tag lookup and replacement.
What is false sharing?|Independent writes to data on one coherence line create invalidation traffic.|How can you reduce it?|Separate frequently written fields or aggregate per thread.
What is cache coherence?|Coordination of cached copies of a memory location across cores.|Does coherence define all ordering?|No. Memory consistency is a separate issue.
What is write-back?|A modified line can remain dirty in cache until written back.|What is write-through?|Writes propagate to the next level according to the cache policy.
Why is row-major traversal often faster?|The inner loop accesses adjacent elements and reuses fetched lines.|When might it differ?|Layout, tiling and compiler optimizations can change results.
What is a pipeline hazard?|A dependency or resource conflict that delays instruction progress.|Name a data hazard.|A consumer needs a result not yet available.
What is branch prediction?|Predicting control flow to keep the pipeline busy.|What does a misprediction cost?|Speculative work is discarded and the pipeline redirects.
What is NUMA?|Memory access cost depends on the CPU and memory node.|How do you investigate?|Measure local versus remote placement with fixed workload and affinity.
Latency versus bandwidth?|Latency is time per operation; bandwidth is data per unit time.|Can bandwidth be high with high latency?|Yes, especially with many outstanding requests.
What is a memory controller?|Hardware coordinating memory requests to DRAM.|What affects throughput?|Channels, access pattern, contention and timing.`],
["Processes, scheduling & I/O",`Process versus thread?|A process owns an address space and resources; threads share process resources and have separate execution state.|What is per-thread?|Registers, stack and scheduling state.
What is a syscall?|A controlled entry into the kernel for an OS service.|Does it always switch tasks?|No. The same task can return directly.
What is a context switch?|Saving one task state and restoring another.|What can it cost?|Scheduling, cache and translation disruption.
What is a runnable task?|A task eligible for CPU execution.|What is a blocked task?|One waiting for an event or resource.
What is preemption?|The scheduler can stop a running task to run another.|Can it happen on one core?|Yes.
What is starvation?|A task repeatedly fails to obtain a resource.|How is it different from deadlock?|Other tasks can still progress.
What is priority inversion?|A high-priority task waits for a resource held by a lower-priority task.|What can help?|Priority inheritance where supported.
What is a file descriptor?|A per-process integer referencing an open file description.|What does dup share?|The underlying open file description, including offset.
What is blocking I/O?|An operation may sleep until it can make progress.|What is EAGAIN?|A nonblocking operation cannot currently proceed.
What does poll report?|Readiness of supported descriptors.|Does readiness guarantee a full read?|No. Handle partial transfers and races.
What is IPC?|Communication between processes through mechanisms such as pipes, sockets or shared memory.|Does shared memory synchronize itself?|No.
What is a system call versus a library call?|A library function may run entirely in user space or invoke syscalls.|Is printf always one syscall?|No. Buffering and implementation matter.
What is a zombie process?|An exited child whose status has not yet been reaped.|How is it reaped?|A parent or designated reaper waits for it.
What is fork?|Creating a child process with logically separate address space, commonly using copy-on-write.|What does exec do?|Replaces the current process image.
What is a page cache?|Kernel caching of file data in memory.|Does it guarantee durability?|No. Persistence requires the relevant synchronization and storage guarantees.
Why use a monotonic clock?|To measure elapsed time without wall-clock adjustments.|Does sleep guarantee exact wake time?|No. Scheduling can delay execution.`],
["Concurrency & synchronization",`What is a data race in C++?|Conflicting concurrent accesses to one memory location, at least one write, without required synchronization.|What is the result?|Undefined behavior.
What is a race condition?|A result depends on timing or interleaving.|Can it exist without a C++ data race?|Yes, for example a logically incorrect sequence of atomic operations.
What is a mutex?|A mutual exclusion lock that may block the waiting thread.|What does it protect?|An invariant or critical section.
What is a spinlock?|A lock whose waiters typically spin in appropriate contexts.|When avoid long spinning?|When the holder may be delayed or sleep.
What is a deadlock?|A set of tasks cannot progress because of cyclic dependencies.|How reduce risk?|Use a consistent lock order and avoid uncontrolled waits.
What are the four Coffman conditions?|Mutual exclusion, hold and wait, no preemption of resources, and circular wait.|Does lock ordering solve every deadlock?|No. Other resource waits can form cycles.
What is an atomic read-modify-write?|An indivisible operation such as fetch_add.|Does it protect multiple fields?|Only the operation itself.
What does relaxed atomic ordering guarantee?|Atomicity and per-object modification order.|Does it publish other data?|No.
What is release/acquire?|A matching release and observing acquire can establish happens-before.|What must the acquire observe?|The release or relevant release sequence.
Does volatile make a counter thread-safe?|No. It does not provide atomicity or inter-thread ordering.|What should you use?|A suitable atomic or lock.
What is a condition variable?|A wait mechanism used with a mutex and predicate.|Why recheck the predicate?|Wakeups can be spurious or another consumer may take the work.
What is a missed wakeup?|A waiter misses a notification because state and waiting are not coordinated.|How prevent it?|Protect the predicate and wait with the associated mutex.
What is a semaphore?|A counter controlling access to a limited number of permits.|How does it differ from a mutex?|A mutex has ownership semantics; a semaphore represents permits.
What is lock contention?|Multiple tasks compete for a lock.|How investigate?|Measure hold time, wait time and access patterns.
What is an ABA problem?|A value changes from A to B and back to A, hiding intervening changes from a comparison.|Possible mitigation?|Version tags or suitable reclamation protocols.
What is a memory barrier?|An ordering primitive with a defined scope and contract.|Does it fix a data race by itself?|No. The full synchronization protocol must be correct.`],
["C & C++ fundamentals",`What does static mean at file scope in C?|Internal linkage for functions or objects.|What about a local static?|It has static storage duration.
What does const mean?|The object cannot be modified through that const-qualified access.|Can const int* be reassigned?|Yes, the pointer can be reassigned.
What is a const pointer?|A pointer that cannot be reassigned after initialization.|Read int* const p.|Constant pointer to int.
What does volatile mean?|Accesses through volatile-qualified lvalues are observable according to language rules.|Is it a lock?|No.
What is undefined behavior?|Behavior for which the language imposes no requirements.|Examples?|Signed overflow, invalid dereference and data races.
What is a dangling pointer?|A pointer to storage whose object lifetime has ended.|Does setting one alias null fix others?|No.
What is a memory leak?|Allocated storage becomes unreachable without being released.|How detect it?|Use ownership review and tools such as LeakSanitizer where supported.
What is pointer arithmetic?|Adding one to a T pointer advances by sizeof(T) within the valid array range.|Can you dereference one-past-end?|No.
What is sizeof?|The size of a type or object in bytes.|Does sizeof a pointer give array length?|No.
malloc versus new?|malloc allocates raw storage; new also constructs objects and returns a typed pointer.|How release them?|Use free for malloc and delete or delete[] for matching new.
What is RAII?|Resource ownership tied to object lifetime.|Why useful?|Destructors release resources on scope exit and unwinding.
What is a unique_ptr?|A move-only owning smart pointer.|Can you copy it?|No. Transfer ownership with a move.
What is a shallow copy?|Copying fields including pointer values without duplicating referenced resources.|What can go wrong?|Double release or unintended sharing.
What is the rule of five?|Consider destructor, copy and move operations for resource-owning types.|What is preferred when possible?|The rule of zero using RAII members.
What is object padding?|Unused bytes inserted to satisfy alignment requirements.|Is struct layout portable as a wire format?|No. Define explicit serialization.
What is a virtual destructor for?|Safe deletion through a base pointer when the base is polymorphic.|When is it needed?|When objects may be deleted through that base interface.`],
["C code and bitwise traps",`What does 1u << 3 produce?|8, with bit 3 set.|What if shift count equals width?|Undefined behavior for the promoted left operand.
How set a bit?|v |= 1u << bit, with a valid shift count.|How clear it?|v &= ~(1u << bit).
How test a bit?|Check (v & mask) != 0.|How toggle it?|v ^= mask.
How extract bits 7:4?|Use (v >> 4) & 0xFu on an unsigned value.|How validate a field width?|Check bounds and avoid shifting by the type width.
What is endianness?|Byte order of multibyte values in memory.|Does it change bit numbering in a register specification?|Follow the specification; byte order and field numbering are distinct.
What is integer promotion?|Small integer types often promote to int or unsigned int in expressions.|Why care about masks?|Promotions can change width and signedness.
Why avoid signed overflow?|It is undefined behavior in C and C++.|Does unsigned overflow wrap?|Yes, modulo 2 to the width.
Why can a <= length loop be wrong?|It may access one element past the end.|What about zero length?|A correct half-open loop performs no access.
What does memcpy require?|Valid nonoverlapping source and destination ranges.|What handles overlap?|memmove.
What is array decay?|In many expressions an array becomes a pointer to its first element.|Where does it not decay?|For example, as the operand of sizeof on an array.
What is a function pointer?|A pointer to a function of a compatible type.|Why use one in a driver?|Callbacks and operation tables.
What is a macro risk?|Text substitution can evaluate arguments multiple times.|Alternative?|A typed inline function where appropriate.
What is a buffer overflow?|A write beyond the destination bounds.|How guard a length addition?|Check length <= capacity - offset after validating offset <= capacity.
What is alignment?|A requirement or preference for addresses to be multiples of a boundary.|Can padding change sizeof a struct?|Yes.
What is a use-after-free?|Accessing storage after its lifetime ends.|How investigate?|Use AddressSanitizer and trace ownership.
Why is returning a local variable address unsafe?|Its automatic lifetime ends on return.|What can you return instead?|A value or a handle with a defined lifetime.`],
["Linux kernel & drivers",`What is kernel space?|Privileged execution and memory used by the OS kernel.|What is user space?|Restricted application execution.
What is a character device?|A device interface commonly accessed through file operations.|Which operations are common?|open, read, write, ioctl and release.
What is ioctl?|A device-specific control interface on a file descriptor.|What must be validated?|Command, sizes, flags, permissions and user data.
What is probe?|A driver initialization callback for a matched device.|What if initialization fails?|Unwind acquired resources in reverse order.
What is remove?|The device detachment path.|Can open handles remain?|Yes. Gate operations and preserve state until references drain.
What is an interrupt?|A signal that causes the CPU to service an event.|What is polling?|Repeatedly checking device state.
Can a hard IRQ handler sleep?|No.|Where put sleepable work?|A suitable threaded IRQ or workqueue.
What is a threaded IRQ?|An interrupt handling arrangement with a thread for suitable work.|What must the top half do?|Identify and handle urgent source conditions as required.
What is a workqueue?|A mechanism to defer work to worker context.|Can every workqueue callback sleep?|Normal worker context can, subject to locking and API constraints.
What does copy_from_user do?|Copies user data into kernel memory and returns the number of bytes not copied.|Can it fail?|Yes. Check the return and validate contents.
What is GFP_KERNEL?|A sleepable allocation flag combination commonly used in process context.|Can it fail?|Yes.
What is GFP_ATOMIC?|An allocation mode for contexts that cannot sleep.|Does it guarantee memory?|No.
kmalloc versus vmalloc?|kmalloc provides physically contiguous allocations within its constraints; vmalloc provides virtually contiguous space.|Does either give a DMA address?|No. Use the DMA API.
What is a kernel module?|Loadable code extending the running kernel.|Is the internal ABI stable?|Linux does not promise a stable in-kernel module ABI.
What is reference counting?|Tracking active owners to determine object lifetime.|Does a reference protect mutable fields?|No. Synchronization is separate.
What must teardown handle?|New submissions, in-flight DMA, IRQs, workers and references.|Does a timeout prove DMA stopped?|No. Quiesce or reset safely before releasing memory.`],
["PCIe, MMIO & DMA",`What is PCIe?|A point-to-point interconnect carrying transactions between components.|What is a root complex?|The host-side connection to the PCIe hierarchy.
What is a BAR?|A PCI configuration register describing a resource aperture.|Is it directly a CPU pointer?|No. Map the resource with platform APIs.
What is MMIO?|Accessing device registers through a mapped address space.|What Linux accessors are common?|readl and writel for appropriate mappings.
What is a posted write?|A write that can be buffered before reaching the target.|Does a CPU fence prove device completion?|No. Follow device-specific ordering and completion rules.
What is DMA?|Device-initiated transfer to or from memory.|Does the CPU still configure it?|Usually yes, through descriptors and control registers.
What is an IOMMU?|A translator and protection mechanism for device address spaces.|Is a DMA address always physical?|No.
What is a streaming DMA mapping?|A mapping with explicit direction and ownership or synchronization rules.|What after mapping?|Check errors and follow the DMA API before CPU or device access.
What is coherent DMA memory?|Memory with coherent CPU/device visibility under the API contract.|Does it eliminate ordering barriers?|No.
What is a descriptor ring?|A bounded array of work or completion entries reused cyclically.|What prevents overwrite?|Correct head/tail ownership and synchronization.
What is a doorbell?|A device notification that work is available.|What must precede it?|Descriptor publication according to the device protocol.
What is MSI-X?|Message-signaled interrupts supporting multiple vectors.|Why multiple vectors?|Queues can be distributed across CPUs where supported.
What is PCIe link width?|The number of active lanes, such as x16.|Can it negotiate lower?|Yes. Check the actual link state.
What limits transfer throughput?|Link rate, protocol overhead, memory bandwidth and workload size.|How measure it?|Divide transferred bytes by synchronized elapsed time.
What is pinning memory?|Keeping pages available for a defined use, often involving DMA.|Is pinning free?|No. It affects memory management and requires proper lifetime handling.
What is an interrupt storm?|An excessive rate of interrupts consuming CPU time.|How investigate?|Check source acknowledgment, moderation and event rate.
What is PCI enumeration?|Discovering functions and assigning or recording resources.|What identifies a function?|Its bus, device and function address.`],
["GPU & compute architecture",`What is a GPU suited for?|High-throughput parallel work with many independent operations.|Is every task faster on a GPU?|No. Serial work and transfer overhead can dominate.
What is a CUDA grid?|The collection of blocks launched for a kernel.|What is a block?|A group of threads with block-level cooperation.
What is a warp?|A group of 32 CUDA threads on NVIDIA GPUs.|What is divergence?|Lanes take different control-flow paths, potentially reducing efficiency.
What is an SM?|A streaming multiprocessor executing scheduled GPU work.|What limits resident blocks?|Registers, shared memory and architectural limits.
What is global memory?|Device memory accessible across the GPU execution context.|Is it low latency?|Generally higher latency than registers or shared memory.
What is shared memory?|On-chip memory shared by threads in a block.|What is a bank conflict?|Multiple accesses contend for a bank under the architecture's rules.
What is coalescing?|Combining suitable neighboring lane accesses into fewer memory transactions.|What pattern helps?|Adjacent lanes accessing adjacent aligned elements.
What is occupancy?|The fraction of supported resident warps active on an SM.|Does maximum occupancy guarantee speed?|No.
What is a CUDA stream?|An ordered sequence of operations submitted to a device.|Do separate streams always overlap?|No. Dependencies and hardware resources matter.
Are kernel launches synchronous?|Ordinary CUDA launches are asynchronous with respect to the host.|When check execution errors?|At an appropriate synchronization boundary.
Why guard the last block?|The grid can contain more threads than elements.|What is the guard?|Check the global index is less than n.
What is unified virtual addressing?|A unified virtual address space convention for supported host/device allocations.|Does it imply equal access speed?|No.
What is managed memory?|Memory managed for access by CPU and GPU under CUDA's migration rules.|What can hurt performance?|Page migration and access patterns.
How time GPU work?|Use appropriate CUDA events or synchronization for the intended interval.|What does CPU launch timing measure?|Often submission overhead.
What is arithmetic intensity?|Operations per byte transferred.|Why useful?|It helps reason about compute versus bandwidth limits.
What does Compute Sanitizer help find?|Classes of device memory and synchronization errors depending on the tool.|Does a clean run prove correctness?|No.`],
["Validation & diagnostics",`What is a stress test?|A bounded workload designed to exercise a target under demanding conditions.|Does high utilization prove correctness?|No. Check an independent oracle.
What is a test oracle?|A method to determine expected results.|Why independent?|Shared bugs can hide mismatches.
What is a reproducible seed?|A recorded value initializing a deterministic generator.|What else record?|Generator version, input, device and software versions.
What boundary sizes matter?|Zero, one, and values around page, vector, warp and block boundaries.|Why 31, 32, 33?|They exercise a 32-thread warp boundary.
How test memory integrity?|Write known patterns, read back and compare with expected values.|Name patterns.|Zeros, ones, alternating bits and address-derived values.
What is silent data corruption?|Incorrect data without a reported error.|How detect it?|Independent output checks and appropriate error counters.
What is a false positive?|A test reports failure without a product defect.|How reduce it?|Validate the harness, thresholds and environment.
What is a flaky test?|A test that inconsistently passes under similar conditions.|What first?|Capture seeds, timing, environment and first failure.
What is a diagnostic preflight?|Checks for capability, ownership, limits and prerequisites.|Unsupported versus pass?|Report unsupported separately.
What is a timeout?|A deadline exceeded without expected completion.|Is it automatically a hardware failure?|No. Check infrastructure, scheduling and device state.
How handle a mismatch?|Record first offset, expected and actual values, seed and versions.|What next?|Replay and minimize the failing case.
What is fault injection?|Deliberately introducing a controlled fault to test detection or recovery.|Where run it?|In an approved isolated test environment.
What is a regression test?|A test protecting previously fixed behavior.|What makes it useful?|A minimal reproducible case with a clear oracle.
What is a coverage matrix?|A map of features, configurations and test cases.|How prioritize?|Risk, boundaries and important interactions.
What is a pre-beta driver extension?|An evolving interface used for early feature validation.|How handle changes?|Version it and check capabilities.
What belongs in a bug handoff?|Expected and actual behavior, reproduction, versions, evidence and impact.|What about hypotheses?|Label them separately from observations.`],
["Debugging, builds & performance",`What is a backtrace?|A chain of active function frames.|Why need symbols?|To map addresses to functions and source.
What does a debugger breakpoint do?|Stops execution at a specified condition or location.|What is a watchpoint?|Stops on access or change to a watched location, depending on support.
What is a core dump?|A snapshot of process state on termination.|What must match it?|The binary and debug symbols.
What does ASan detect?|Many out-of-bounds and use-after-free errors.|Does it catch all bugs?|No.
What does TSan detect?|Many data races in instrumented programs.|What is its limitation?|It observes executed paths and adds overhead.
What is a compiler versus linker error?|Compilation checks or translates source; linking resolves symbols and relocations.|What is undefined reference?|A required definition was not found.
What is an object file?|Compiled code and data with symbols and relocations.|What does nm inspect?|Symbol information.
What does optimization do to debugging?|Inlining and variable elimination can obscure source-level state.|What helps?|Keep matching debug information and inspect disassembly.
What is git bisect?|A search for the first bad revision using good/bad tests.|What if the test is flaky?|Stabilize it or results can mislead.
What is a profiler?|A tool measuring where time or resources go.|What is sampling?|Periodic observation of execution state.
What is p99 latency?|The value at or below which roughly 99 percent of samples fall.|Why report it?|It exposes tail behavior.
What is a baseline?|A reference measurement under recorded conditions.|How compare fairly?|Use equivalent inputs, repeated trials and correctness checks.
What is a race reproducer?|A test that makes a timing issue observable.|Can stress alone prove absence?|No.
What is a build ID?|An identifier for a particular binary build.|Why record it?|To match logs, symbols and artifacts.
What is a performance bottleneck?|The resource or stage limiting the target metric.|How verify it?|Measure and change one factor at a time.
What is a minimal reproducer?|The smallest reliable case showing the failure.|Why useful?|It narrows hypotheses and supports regression testing.`],
["Practical system scenarios",`A device stops completing requests. First check?|Trace submission, descriptor visibility, doorbell, device state and completion delivery.|What evidence first?|Request IDs, timestamps and first error.
A driver crashes after close. Likely concern?|An in-flight callback or DMA using freed state.|How investigate?|Trace references and teardown ordering.
A test passes at 32 elements but fails at 33. Why?|Suspect partial-block bounds or tail handling.|How verify?|Test 31, 32, 33 and inspect indices.
A GPU test fails once in 10000 runs. Next step?|Preserve seed and versions, then build bounded replay and isolate timing.|Could the harness be wrong?|Yes. Verify the oracle independently.
RAM usage rises after each run. Is it a leak?|Check live allocations, mappings, caching and retained references.|What experiment?|Repeat with fixed inputs and measure after cleanup.
A device reads stale descriptors. What inspect?|Ownership transfer, DMA synchronization and ordering before notification.|Will volatile fix it?|No.
A thread waits forever after notification. What inspect?|Predicate, mutex, shutdown and notification ordering.|What capture?|All thread stacks and queue state.
A PCIe transfer is slow. What check?|Negotiated link speed and width, transfer size, topology and contention.|How isolate?|Compare fixed-size transfers with controlled placement.
A process segfaults on first access. What inspect?|Address, permissions, mapping and object lifetime.|Is every page fault a segfault?|No.
A diagnostic reports unsupported hardware. Pass?|No. Record unsupported with capability and revision.|Why separate it?|Coverage must remain accurate.
A register has write-one-to-clear bits. Safe RMW?|A generic read-modify-write may clear unrelated events. Follow the specification.|What alternative?|Use the documented clear operation.
A stress run overheats a lab device. Action?|Stop according to lab policy, preserve evidence and notify the owner.|How prevent recurrence?|Set approved limits and monitoring.
Two builds differ in performance. What compare?|Same workload, flags, device state, warmup and repeated measurements.|What report?|Distribution and correctness.
A firmware change breaks boot. How triage?|Identify the last successful stage, capture logs and compare a known-good build.|What next?|Test one change at a time with the firmware owner.
How explain your RF experience?|Describe a real driver or build issue, evidence, your action and result.|What if details are confidential?|Use a sanitized example and disclose only permitted information.
How design a diagnostic tool?|Define capabilities, bounded execution, independent checks, result schema and cleanup.|What failures distinguish?|Product failure, timeout, unsupported and infrastructure error.`]
];
rapidGroups.push(["Memory & hardware calculations",`How many offset bits for 2 MiB pages?|21, since 2 MiB equals 2 to the power 21 bytes.|For 4 KiB?|12.
Split 0xABCDEF with 4 KiB pages.|VPN 0xABC and offset 0xDEF.|Frame 0x123 maps it to?|0x123DEF.
How many 4 KiB pages cover 8 GiB?|2097152, assuming binary units.|Formula?|8 × 2^30 divided by 2^12.
How large is a flat table for 32-bit VA, 4 KiB pages, 4-byte PTEs?|2^20 entries × 4 bytes = 4 MiB.|Why multilevel?|Avoid allocating all entries for sparse spaces.
A 64 KiB cache has 64-byte lines. How many lines?|1024 lines.|At 4 ways, how many sets?|256 sets.
For 64-byte lines, how many line offset bits?|6 bits.|For 256 sets, index bits?|8 bits in a simple power-of-two indexing model.
A cache hit takes 2 ns, miss total 80 ns, hit rate 95%. Average?|0.95 × 2 + 0.05 × 80 = 5.9 ns.|What assumption?|The miss time is total access time, not an extra penalty.
A 1 GiB transfer takes 0.25 s. Bandwidth?|4 GiB/s, about 4.29 GB/s.|Why distinguish units?|GiB is binary and GB is decimal.
PCIe 4.0 x16 theoretical one-direction rate?|16 GT/s × 16 × 128/130 ÷ 8 ≈ 31.5 GB/s before protocol overhead.|Is this measured throughput?|No.
A kernel has 257 items and 256 threads per block. Blocks?|2 blocks.|Valid threads in second block?|1.
A 1000-item batch takes 20 ms. Throughput?|50000 items/s.|Is latency 20 microseconds per item?|That is average time per item for throughput, not necessarily individual latency.
A 4-byte array has stride 16 bytes. Lines for 16 elements?|With aligned start and 64-byte lines, four lines.|Contiguous 16 elements?|One aligned line.
A 32-bit unsigned value is 0xF0. Shift right by 4?|0x0F.|Mask low nibble?|0xF.
A 32-bit mask for bits 7 through 4?|0xF0u.|Why use unsigned?|Defined bitwise and shift behavior.
A buffer has capacity 100, offset 80 and length 30. Valid?|No. Length exceeds capacity minus offset, which is 20.|Why subtract?|Avoid overflow in offset + length.
A test passes 999 of 1000 times. Failure rate?|0.1 percent observed.|Does that prove the true rate?|No. It is a sample estimate.`],
["C++ output and reasoning",`What does sizeof(int) guarantee?|Size in bytes, commonly 4, implementation dependent. The language guarantees a minimum range, not a specific byte count.|Is a byte always 8 bits?|C and C++ permit other CHAR_BIT values.
int a[4]; inside its scope, sizeof(a)/sizeof(a[0])?|4.|After passing a as an int* parameter?|It no longer gives the array length.
int x=5; int* p=&x; *p=9; x?|9.|What is p?|The address of x.
const int* p points to x. Can p point elsewhere?|Yes, unless p itself is const.|Can you write through p?|No.
int* const p points to x. Can p be reassigned?|No.|Can *p change?|Yes if x is writable.
int a=1; int b=a++; a and b?|a is 2, b is 1.|What does ++a yield?|The incremented value.
What is the value of 5/2 in C++ integer arithmetic?|2.|For 5.0/2?|2.5.
What is 1u << 5?|32 on implementations with at least 6 unsigned bits.|Is 1 << 31 always safe?|Check type width and language rules; use an appropriate unsigned type.
Can i++ + i++ be relied upon in C++17?|No. The modifications are unsequenced for this expression.|How fix?|Separate operations into statements.
What is the lifetime of a temporary bound to a local const reference?|It is commonly extended to the reference lifetime, with exceptions.|Does returning a reference extend it indefinitely?|No.
What happens when a unique_ptr is moved?|The destination owns the object and the source becomes empty.|Can both delete it?|No.
A base destructor is nonvirtual. Delete derived via base pointer?|Generally undefined behavior when dynamic and static types differ.|Fix?|Use an appropriate virtual destructor for polymorphic deletion.
What does vector reallocation invalidate?|Pointers, references and iterators into the old storage.|Does reserve change size?|No.
What does unordered_map rehash invalidate?|Iterators, while references and pointers to elements remain valid.|Can insertion trigger rehash?|Yes.
What is the danger of printf format mismatch?|Undefined behavior for incompatible arguments.|Print size_t in C?|Use %zu.
What is a noexcept promise?|An exception escaping the function triggers termination.|Why useful for moves?|Containers can use nonthrowing moves during reallocation.`]);
const rapidBank=rapidGroups.flatMap(([group,text])=>text.trim().split("\n").map((line,i)=>{
 const [q,a,follow,reply]=line.split("|");
 return {group,q,a,follow,reply,id:group+":"+i};
}));
function rapidMarkdown(){
 return "# Rapid-fire interview bank\n\nOriginal practice questions. Candidate reports are anecdotal and team dependent.\n\n"+
 rapidGroups.map(([g])=>"## "+g+"\n\n"+rapidBank.filter(x=>x.group===g).map((x,i)=>
 (i+1)+". **"+x.q+"**\n\n   "+x.a+"\n\n   Follow-up — "+x.follow+" "+x.reply
 ).join("\n\n")).join("\n\n");
}
