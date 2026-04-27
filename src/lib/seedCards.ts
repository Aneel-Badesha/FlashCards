import type { Card } from '../types'

// Pre-parsed cards from the user's Google Doc
// Each id is a stable string; SM-2 state is initialized separately in cardStore

function card(id: string, front: string, back: string, tags: string[]): Card {
  return { id, front, back, tags, createdAt: 1, updatedAt: 1 }
}

export const seedCards: Card[] = [
  // ── Communication Protocols ────────────────────────────────────────────────
  card('seed-gpio', 'GPIO',
    'General Purpose Input/Output — single wire, either high or low.',
    ['Embedded']),

  card('seed-i2c', 'I2C',
    `Inter-Integrated Circuit — serial protocol between master (controller) and slave (peripheral).

- 2 wires: SDA (data), SCL (clock)
- Synchronous with shared clock
- Half duplex (1-way communication)
- Big endian (MSB first)
- 128 unique addresses
- 400pF max bus capacitance
- Data format: start → 7-bit address → R/W bit → ACK/NACK → 8-bit data → ACK/NACK → stop`,
    ['Embedded']),

  card('seed-spi', 'SPI',
    `Serial Peripheral Interface — connects MCUs to peripheral devices.

- 4 wires: SCLK (clock), MOSI (master out slave in), MISO (master in slave out), SS/CS (chip select)
- Synchronous with shared clock
- Full duplex (2-way communication)
- Clock Polarity (CPOL): 0 = idles low, 1 = idles high
- Clock Phase (CPHA): 0 = sample on rising edge, 1 = sample on falling edge`,
    ['Embedded']),

  card('seed-uart', 'UART',
    `Universal Asynchronous Receiver/Transmitter — serial communication between 2 devices.

- 2 wires: TX (transmit), RX (receive)
- Full duplex, point-to-point
- Asynchronous — no clock; uses shared Baud rate (e.g. 9600, 115200 Bd)
- Baud Rate = Clock Frequency / (16 × Divider)
- Little endian (LSB first)
- Data format: start bit (0) → 8 data bits → parity bit → stop bit (1)`,
    ['Embedded']),

  card('seed-can', 'CAN Bus',
    `Controller Area Network — message-based protocol for ECU communication; primary standard in automotive.

- No master; any device can transmit when bus is idle
- 2 wires: CAN-H (yellow) and CAN-L (green), twisted pair to reduce EMI
- Terminated with 120Ω resistors on each end
- Data format: SOF → 11/29-bit identifier (priority) → RTR → r0/r1 → 4-bit DLC → up to 8 bytes data → 16-bit CRC → 2-bit ACK → 7-bit EOF`,
    ['Embedded']),

  card('seed-i2s', 'I2S',
    `Inter-Integrated Circuit Sound — serial interface for digital audio between ICs.

- 3 wires: SD (serial data), WS (word select), SCK (clock)
- Synchronous with shared clock
- Half duplex
- Supports uncompressed audio up to 32-bit, sample rates 384kHz+
- Data format (Philips): MSB first (big endian), delayed 1 bit after WS
  - WS = 0 → left channel
  - WS = 1 → right channel
- Supports 16, 24, 32 bits per sample`,
    ['Embedded']),

  card('seed-csi', 'CSI',
    `Camera Serial Interface — high-speed serial standard (MIPI) for camera sensor → host processor.

- CSI-2 is the current standard
- 15-pin format: GND, differential data lanes (CAM_D0/D1 P/N), differential clock lane, I2C/CCI (SDA/SCL), 3.3V power, enable/IO
- Supports 1080p to 8K+, high frame rates, low latency
- Packet types:
  - Short Packet: Data ID, Data 0, Data 1, ECC
  - Long Packet: Data ID, Word Count, Data bytes, CRC
- Data types: RAW (Bayer 8–14bit), YUV (12–20bit), RGB (12–20bit)`,
    ['Embedded']),

  card('seed-dsi', 'DSI',
    `Display Serial Interface — high-speed serial standard (MIPI) for host processor → display panel.

- Clock lane (1 pair) + 1–4 data lanes + GND
- Up to 6 Gbps data transfer rate
- Two modes: Video mode (streaming) and Command mode (send instructions)
- Low power mode for static images, high speed mode for video
- Packet types: Short Packet (Data ID, Data 0, Data 1, ECC) and Long Packet (Data ID, Word Count, Data bytes, CRC)`,
    ['Embedded']),

  card('seed-displayport', 'DisplayPort',
    `High-bandwidth display interface by VESA — video/audio from SoC/GPU to display.

- Packet-based protocol (not a continuous stream)
- 1–4 data lanes, no dedicated clock lane (clock embedded in signal)
- Main Link: carries video/audio data
- AUX Channel: link training, display configuration, control data`,
    ['Embedded']),

  card('seed-hdmi', 'HDMI',
    `High-Definition Multimedia Interface — uncompressed video/audio from SoC/GPU to display.

- Continuous pixel stream
- 3 data lanes + 1 clock lane
- Supports both audio and video
- HDMI 2.0: 18 Gbps bandwidth
- HDMI 2.1: 48 Gbps bandwidth`,
    ['Embedded']),

  // ── Testing ────────────────────────────────────────────────────────────────
  card('seed-jtag', 'JTAG',
    `Joint Test Action Group — serial debugger for communicating with, testing, and programming ICs.

Uses:
- Boundary Scan Testing: verify electrical connections without physical probes
- Software Debugging: halt processor, step code, inspect registers/memory
- Firmware Programming: write code to non-volatile flash

Test Access Point (TAP) pins:
- TCK: Test Clock — synchronizes the state machine
- TMS: Test Mode Select — controls TAP state transitions
- TDI: Test Data In — shifts instructions/data into device
- TDO: Test Data Out — shifts data out to host
- TRST: Test Reset — async reset to Test Logic Reset state`,
    ['Firmware']),

  card('seed-gdb', 'GDB',
    `GNU Debugger — debug code while running or after a crash by stepping through execution.

Common commands:
- b [location]  set breakpoint
- r             run program
- n             next line (step over)
- s             step into function
- c             continue until next breakpoint
- p [var]       print variable value
- bt            backtrace (call stack)`,
    ['Firmware']),

  // ── Networking ────────────────────────────────────────────────────────────
  card('seed-tcp', 'TCP',
    `Transmission Control Protocol — guarantees delivery with a virtual connection (3-way handshake).

Handshake: SYN → SYN-ACK → ACK

- Data split into segments; ACK required for each
- Sender retransmits if no ACK received
- Ordered, reliable delivery
- Examples: HTTP, SMTP, FTP`,
    ['Networking']),

  card('seed-udp', 'UDP',
    `User Datagram Protocol — connectionless; no handshake, no delivery guarantee.

- No tracking of segment order or arrival
- Lower overhead than TCP
- Best for latency-sensitive applications
- Examples: live streaming, online gaming, DNS queries`,
    ['Networking']),

  card('seed-nic', 'NIC',
    'Network Interface Controller — hardware that connects a device to a network.',
    ['Networking']),

  card('seed-ip', 'IP Address',
    `Internet Protocol Address — unique ID assigned to every device on a network; changes when switching networks.

- Public IP: assigned to home network, visible on the internet
- Private IP: local address assigned by router to individual devices
- IPv4: 4 decimal-separated numbers (e.g. 192.168.1.1) — limited address space
- IPv6: 128-bit hex format (e.g. 2001:0db8:85a3::8a2e:0370:7334) — near-infinite addresses`,
    ['Networking']),

  card('seed-mac', 'MAC Address',
    `Media Access Control Address — unique 12-digit hex ID burned into a device's NIC at manufacture.

- Static (hardware-assigned)
- Used to identify devices on a local network
- Format: 6 pairs of hex digits, e.g. AA:BB:CC:DD:EE:FF`,
    ['Networking']),

  card('seed-server', 'Server',
    `High-powered PC with multiple CPUs, lots of memory and storage, designed for 24/7 uptime.

Types:
- Web Server: hosts websites (Apache, Nginx)
- File Server: central network storage
- Email Server: handles send/receive/storage of emails
- Game Server: hosts multiplayer game worlds
- Database Server: stores/organizes data for apps`,
    ['Networking']),

  card('seed-datacenter', 'Data Center',
    `Warehouse storing large racks of servers, storage drives, and network equipment for collecting, processing, storing, and distributing data at scale.

Infrastructure layers:
- Compute: rack/blade servers
- Storage: block and file storage
- Network: cables, switches, routers`,
    ['Networking']),

  card('seed-osi', 'OSI Model',
    `Open Systems Interconnection Model — 7-layer framework for network communication.

7 - Application:   User-facing services (HTTP, DNS)
6 - Presentation:  Format, encrypt, compress (JPEG, TLS)
5 - Session:       Maintain connections, control ports (SQL, RPC)
4 - Transport:     End-to-end transmission (TCP, UDP)
3 - Network:       Logical addressing and routing (IP)
2 - Data Link:     Device-to-device on same network via MAC (Ethernet, Wi-Fi)
1 - Physical:      Raw bits over hardware (cables, fiber optics)

Benefits: troubleshoot layer-by-layer, vendor interoperability, modular design`,
    ['Networking']),

  card('seed-dpu', 'DPU',
    `Data Processing Unit — SoC combining CPU + NIC + hardware accelerators for moving and securing data.

- Third pillar of data center hardware (CPU, GPU, DPU)
- Offloads tasks from CPU: encryption, firewalling, storage management
- Allows CPU and GPU to focus on application/compute workloads`,
    ['Networking']),

  card('seed-azure', 'Azure',
    `Microsoft Azure — cloud computing platform providing on-demand services to individuals and businesses.

Service types:
- Infrastructure (IaaS): virtual machines, storage, networks
- Platform (PaaS): environments for building and deploying apps
- Software (SaaS): finished apps over the web (Microsoft 365)
- Serverless: upload code, Azure runs and scales it automatically`,
    ['Networking']),

  // ── Memory ────────────────────────────────────────────────────────────────
  card('seed-memhierarchy', 'Memory Hierarchy',
    `Order of memory types from fastest/smallest to slowest/largest:

Registers (L0) → L1 Cache → L2 Cache → L3 Cache → RAM → Storage (SSD/HDD)

Each level trades speed for capacity and cost.`,
    ['OS']),

  card('seed-cache', 'CPU Cache',
    `Small, ultra-fast memory stored in or on the CPU to reduce access latency.

- L1: fastest, per-core, KB range
- L2: per-core or shared between 2 cores, MB range
- L3: shared across all cores, MB range

Cache states (MESI protocol):
- Modified (M): only this core has it; main memory is stale
- Exclusive (E): only this core has it; matches main memory
- Shared (S): multiple cores have it; all match main memory
- Invalid (I): stale copy; must refetch`,
    ['OS']),

  card('seed-cachecoherency', 'Cache Coherency',
    `Ensures all CPU cores see the most up-to-date version of shared data.

Implemented via the MESI protocol — cores track each cache line's state (Modified / Exclusive / Shared / Invalid) and coordinate invalidations/updates through the memory bus.`,
    ['OS']),

  card('seed-tlb', 'TLB',
    `Translation Lookaside Buffer — CPU cache that maps virtual addresses to physical addresses.

- Much faster than a full page table walk
- On a TLB miss, the CPU must walk the page table in RAM
- Hardware-managed in most architectures (x86) or software-managed (MIPS)`,
    ['OS']),

  card('seed-cachehitmiss', 'Cache Hit / Cache Miss',
    `Cache Hit: requested data is found in cache → fast access.
Cache Miss: data is NOT in cache → must fetch from a lower memory level.

Types of misses:
- Cold miss: first-ever access to a cache line
- Capacity miss: working set too large for cache
- Conflict miss: two addresses map to the same cache set

Miss penalty = time to fetch from the next level (L2, L3, or RAM).`,
    ['OS']),

  card('seed-virtualmem', 'Virtual Memory',
    `Memory management technique that gives each process a private, contiguous address space mapped to physical RAM.

- Divides a program's memory into fixed-size Pages
- Only active pages are kept in RAM; inactive pages spill to disk (swap)
- Enables running multiple programs without their memory spaces colliding
- Managed by the OS + MMU hardware`,
    ['OS']),

  card('seed-pages', 'Pages',
    `Fixed-size blocks of memory used in virtual memory systems.

- Typical page size: 4KB (x86), 4KB–64KB (ARM)
- The OS loads/evicts pages between RAM and disk as needed
- Huge Pages (2MB, 1GB) reduce TLB pressure for large datasets`,
    ['OS']),

  card('seed-pagetables', 'Page Tables',
    `OS data structure mapping virtual page numbers → physical frame numbers in RAM.

- Each process has its own page table
- Multi-level tables (2–4 levels) conserve memory
- Page Table Entry (PTE) contains: physical frame number, present bit, dirty bit, access permissions`,
    ['OS']),

  card('seed-pagetablewalk', 'Page Table Walk',
    `The process of traversing the multi-level page table in RAM to resolve a virtual → physical address translation.

Triggered by a TLB miss. The CPU's MMU (or OS on software-managed TLBs) walks each level of the page table until it finds the physical frame number.

Expensive — takes multiple memory accesses — which is why the TLB exists.`,
    ['OS']),

  card('seed-pagefault', 'Page Fault',
    `Exception raised when a process accesses a virtual page that is not currently in physical RAM.

Handling:
1. CPU triggers page fault exception
2. OS checks if access is valid (SIGSEGV if not)
3. OS finds the page on disk (swap space or memory-mapped file)
4. OS loads the page into a free RAM frame
5. OS updates the page table and resumes the process

Hard fault (page on disk) is much more expensive than a soft fault (page in RAM but not mapped).`,
    ['OS']),

  card('seed-numa', 'NUMA',
    `Non-Uniform Memory Access — architecture for multi-processor systems where memory access latency depends on physical proximity.

- Each CPU has its own local memory (fast)
- Accessing another CPU's memory (remote) is slower
- OS NUMA-aware schedulers try to keep threads on the same node as their data
- Common in multi-socket servers`,
    ['OS']),

  card('seed-dma', 'DMA',
    `Direct Memory Access — allows hardware peripherals to transfer data to/from RAM without CPU involvement.

- Frees CPU to do other work during data transfers
- CPU programs the DMA controller: source, destination, size
- DMA raises an interrupt when done
- Examples: disk I/O, network packet buffering, audio streaming`,
    ['OS']),

  // ── Bootloader & Boot Process ──────────────────────────────────────────────
  card('seed-bootloader', 'Bootloader',
    `Small program that runs before the OS/application firmware and initializes the hardware.

Stages:
- 1st-stage (ROM bootloader): built into chip; copies 2nd-stage into RAM, verifies signature
- 2nd-stage (e.g. U-Boot, GRUB): initializes peripherals, loads and verifies the main firmware/OS image, hands off execution

Common bootloaders: U-Boot (embedded Linux), GRUB (x86 Linux), SPL (Secondary Program Loader)`,
    ['Firmware']),

  card('seed-bootprocess', 'Boot Process',
    `Power-On → execution from reset vector:

1. ROM bootloader runs (in ROM/on-chip flash)
2. 1st-stage: initialize clock, DRAM controller, minimal I/O
3. 2nd-stage bootloader: loads firmware/OS image from storage (flash, SD, eMMC)
4. Verify image (signature check / CRC)
5. Decompress image if needed
6. Jump to entry point → kernel/firmware starts
7. Kernel initializes drivers, mounts filesystem, starts init/main()`,
    ['Firmware']),

  // ── Kernel ─────────────────────────────────────────────────────────────────
  card('seed-kernel', 'Kernel',
    `Core of an OS — manages hardware resources and provides services to user-space processes.

Monolithic kernel: all OS services (filesystem, drivers, networking) run in kernel space.
- Faster (no IPC between services)
- Harder to maintain; a driver bug can crash the whole system
- Examples: Linux, Windows NT

Microkernel: only essential services in kernel; everything else in user space.
- More stable/secure (isolated services)
- Slower (IPC overhead)
- Examples: QNX, MINIX, seL4`,
    ['OS']),

  card('seed-microkernel', 'Microkernel',
    `OS architecture where only minimal services run in kernel space:
- Memory management
- Process scheduling
- Basic IPC

All other services (drivers, filesystem, networking) run as user-space servers.

Advantages: fault isolation, easier to verify formally, good for safety-critical systems.
Disadvantages: IPC overhead between servers.
Examples: QNX (automotive/embedded), seL4 (formally verified), MINIX`,
    ['OS']),

  // ── Memory types ───────────────────────────────────────────────────────────
  card('seed-ddr', 'DDR (Double Data Rate)',
    `SDRAM variant that transfers data on both the rising and falling clock edges, doubling bandwidth.

Generations:
- DDR1: ~200 MHz, 1.6 GB/s
- DDR2: ~400 MHz, 3.2 GB/s; lower voltage than DDR1
- DDR3: ~800 MHz, 12.8 GB/s; lower power, higher density
- DDR4: ~1600 MHz, 25.6 GB/s; higher density, lower voltage (1.2V)
- DDR5: ~3200 MHz, 51.2+ GB/s; on-die ECC, higher density

Key terms: CAS latency, tRCD, tRP, tRAS, bandwidth = 2 × frequency × bus width / 8`,
    ['Hardware']),

  card('seed-sram', 'SRAM',
    `Static Random Access Memory — uses flip-flops (6 transistors/cell) to hold bits without refresh.

- Faster than DRAM (1–10 ns access)
- More expensive, lower density
- Does not need refresh cycles
- Retains data as long as power is supplied
- Used for CPU caches, register files, small fast buffers in MCUs`,
    ['Hardware']),

  card('seed-dram', 'DRAM',
    `Dynamic Random Access Memory — uses 1 transistor + 1 capacitor per cell; must be refreshed periodically.

- Slower than SRAM (~50–100 ns), much cheaper and denser
- Capacitor leaks charge → needs refresh every ~64 ms
- Used for main system RAM
- Types: SDR, DDR, LPDDR (low-power for mobile), GDDR (graphics)`,
    ['Hardware']),

  card('seed-memmap', 'Memory Mapping',
    `Technique of assigning addresses to hardware resources (RAM, ROM, peripherals) in the CPU address space.

- Memory-Mapped I/O (MMIO): peripheral registers appear as memory addresses; CPU reads/writes them like RAM
- Allows uniform address space for all resources
- Device tree / linker script defines the memory map
- Example: STM32 places GPIO registers at 0x40020000; writing to that address toggles a pin`,
    ['Hardware']),

  card('seed-ramrom', 'RAM vs ROM',
    `RAM (Random Access Memory): volatile, read/write, loses data on power loss.
ROM (Read-Only Memory): non-volatile, primarily read, retains data without power.

ROM types:
- Mask ROM: programmed at manufacture, cannot be changed
- PROM: one-time programmable (fuses)
- EPROM: erasable with UV light, reprogrammable
- EEPROM: electrically erasable byte-by-byte; slow, limited write cycles
- Flash: electrically erasable in sectors/pages; fast reads, slower writes

Common embedded use:
- Flash: store firmware (execute-in-place or load to RAM)
- SRAM/DRAM: stack, heap, runtime data
- EEPROM: small config/calibration values`,
    ['Hardware']),

  card('seed-flashmem', 'Flash Memory (NOR vs NAND)',
    `Non-volatile memory that stores data in floating-gate transistors.

NOR Flash:
- Random access (byte-addressable), execute-in-place (XIP) capable
- Faster reads, slower writes/erase
- Used for bootloaders, firmware code storage
- Examples: QSPI NOR flash

NAND Flash:
- Block/page addressable, cannot XIP
- Faster writes/erase, higher density, cheaper per bit
- Used for bulk storage (eMMC, SD cards, SSDs, SPIFFS, LittleFS)
- Requires wear leveling and bad block management`,
    ['Hardware']),

  card('seed-datatypes', 'C Data Type Sizes',
    `Standard sizes (may vary by platform/compiler — always verify with sizeof()):

| Type         | Typical size | Range (signed)                    |
|--------------|-------------|-----------------------------------|
| char         | 1 byte      | -128 to 127                       |
| short        | 2 bytes     | -32,768 to 32,767                 |
| int          | 4 bytes     | -2,147,483,648 to 2,147,483,647   |
| long         | 4 or 8 bytes| platform dependent                |
| long long    | 8 bytes     | ±9.2 × 10^18                      |
| float        | 4 bytes     | ~±3.4 × 10^38 (7 sig digits)      |
| double       | 8 bytes     | ~±1.7 × 10^308 (15 sig digits)    |
| pointer      | 4 or 8 bytes| 32-bit or 64-bit system           |

Use <stdint.h> for guaranteed sizes: uint8_t, uint16_t, uint32_t, uint64_t`,
    ['Software']),

  card('seed-bitsbytes', 'Bits, Bytes, and Words',
    `Bit: smallest unit of data, 0 or 1.
Nibble: 4 bits.
Byte: 8 bits.
Word: processor-native unit — typically 16-bit (8-bit MCU), 32-bit (ARM Cortex-M), or 64-bit (x86-64).

Endianness:
- Big endian: MSB at lowest address (e.g. network byte order, some ARM configs)
- Little endian: LSB at lowest address (x86, default ARM)

Bit numbering: bit 0 = LSB, bit 7 (of a byte) = MSB.`,
    ['Software']),

  // ── CPU Architecture ───────────────────────────────────────────────────────
  card('seed-mmu', 'MMU',
    `Memory Management Unit — hardware block that translates virtual addresses to physical addresses and enforces memory access permissions.

Functions:
- Virtual → physical address translation (via page tables in RAM)
- Memory protection: enforces read/write/execute permissions per page
- Cache control attributes per page region
- Enables OS isolation between processes

Without MMU (bare-metal/RTOS): flat physical address space, no memory protection.
With MMU (Linux): each process has its own virtual address space.`,
    ['Hardware']),

  card('seed-pru', 'PRU',
    `Programmable Realtime Unit — small, deterministic microcontroller cores embedded in some SoCs (e.g. TI AM335x/BeagleBone).

- Runs independently of the main CPU at 200 MHz
- No cache, no pipeline — single-cycle instruction execution (fully deterministic)
- Direct access to I/O pins and memory
- Used for: bit-banging protocols, PWM generation, hard real-time control
- Programmed in C or assembly (TI PRU-ICSS)`,
    ['Firmware']),

  card('seed-cputype', 'CPU vs GPU vs TPU',
    `CPU (Central Processing Unit):
- General-purpose, few powerful cores
- Optimized for serial tasks, branch-heavy code
- Low latency on single tasks

GPU (Graphics Processing Unit):
- Thousands of small parallel cores
- Optimized for throughput on data-parallel workloads (matrix math, rendering)
- High latency per thread but massive parallelism

TPU (Tensor Processing Unit, Google):
- Custom ASIC for matrix multiply (neural network inference/training)
- Higher performance/watt than GPU for ML workloads
- Not general-purpose`,
    ['Hardware']),

  card('seed-risc', 'RISC',
    `Reduced Instruction Set Computer — CPU architecture philosophy:

- Fixed-length instructions (e.g. 32-bit)
- Load/store architecture: operations only on registers; separate load/store instructions for memory
- Many general-purpose registers
- Simple instructions → easy pipelining → high clock speeds

Examples: ARM, MIPS, RISC-V, PowerPC

vs CISC (Complex ISC — x86): variable-length instructions, operations directly on memory, more complex decoding`,
    ['Hardware']),

  card('seed-simd', 'SIMD',
    `Single Instruction, Multiple Data — CPU executes one instruction on multiple data elements in parallel.

- Vectorized operations: one ADD operates on 4 floats simultaneously (e.g. 128-bit register holds 4×32-bit floats)
- Used in: DSP, image processing, ML inference, audio
- Instruction sets: ARM NEON (128-bit), ARM SVE (scalable), x86 SSE/AVX
- Compiler can auto-vectorize loops with -O2/-O3`,
    ['Hardware']),

  card('seed-mips', 'MIPS Architecture',
    `Microprocessor without Interlocked Pipelined Stages — classic RISC architecture.

- 32-bit (MIPS32) or 64-bit (MIPS64)
- 32 general-purpose registers
- Fixed 32-bit instruction encoding
- Load/store architecture
- Originally designed to run at full clock speed with no pipeline stalls
- Widely used in embedded systems, routers, older gaming consoles (PlayStation 1/2)
- MIPS ISA licensed by MIPS Technologies (now open-sourced)`,
    ['Hardware']),

  card('seed-phy', 'PHY (Physical Layer)',
    `Physical Layer chip — implements the electrical/optical portion of a communication interface (OSI Layer 1).

- Sits between the MAC (Media Access Control) and the physical medium (copper, fiber, RF)
- Handles: signal encoding/decoding, clock recovery, line driver/receiver circuits
- Examples:
  - Ethernet PHY: converts MAC's digital signals to 100BASE-TX, 1000BASE-T signals
  - USB PHY: differential signaling, impedance matching
  - SERDES PHY: high-speed serialization/deserialization (PCIe, SATA, MIPI)
- Connected to MAC via RGMII, SGMII, RMII, MII interfaces`,
    ['Hardware']),

  card('seed-compilers', 'GCC vs LLVM',
    `GCC (GNU Compiler Collection):
- Open-source, mature, widely used for embedded (arm-none-eabi-gcc)
- Supports many targets and standards
- Tends to be faster to compile
- Monolithic architecture

LLVM / Clang:
- Modular compiler infrastructure; Clang is the C/C++ frontend
- Better error messages and static analysis tools
- Used by Apple (Xcode), Android NDK, many embedded toolchains
- LLVM IR allows reuse of optimization passes across targets

Both produce equivalent code quality at high optimization levels.`,
    ['Software']),

  card('seed-compilepipeline', 'Compilation Pipeline',
    `Steps to turn source code into an executable:

1. Preprocessor (cpp): expand #includes, #defines, #ifdefs → .i file
2. Compiler (cc1): translate C/C++ → assembly (.s file)
3. Assembler (as): translate assembly → object file (.o) with machine code
4. Linker (ld): combine .o files + libraries → final binary
   - Resolves symbol references
   - Assigns final addresses (via linker script)
   - Produces ELF, binary (.bin), Intel HEX (.hex), or Motorola S-record (.srec)

Flags: -E (preprocess only), -S (compile to asm), -c (compile + assemble, no link)`,
    ['Software']),

  card('seed-fwformats', 'Firmware Image Formats',
    `Common formats for firmware binary distribution:

.bin — raw binary: byte-for-byte memory image; programmer writes it starting at a base address
.hex — Intel HEX: ASCII text with address records + data + checksums; self-describing addresses
.srec / .mot — Motorola S-record: similar to Intel HEX, different syntax
.elf — Executable and Linkable Format: rich format with sections, symbols, debug info; used by debuggers (GDB); usually converted to .bin/.hex for flashing

Flashing tools: OpenOCD, pyOCD, ST-Link Utility, esptool (ESP32), dfu-util (USB DFU)`,
    ['Software']),

  card('seed-alu', 'ALU',
    `Arithmetic Logic Unit — combinational circuit that performs integer arithmetic and bitwise logic.

Operations:
- Arithmetic: ADD, SUB, MUL, DIV
- Logical: AND, OR, XOR, NOT
- Shift: logical shift left/right, arithmetic shift right
- Comparison: sets flags (zero, carry, overflow, negative)

The ALU outputs a result + status flags which drive conditional branches.
Part of the CPU datapath alongside registers and the control unit.`,
    ['Hardware']),

  card('seed-bus', 'Bus (Computer)',
    `Shared communication pathway connecting CPU, memory, and peripherals.

Types:
- Address bus: carries memory address; width determines addressable range (32-bit = 4 GB)
- Data bus: carries data being read/written; width = word size (8, 16, 32, 64-bit)
- Control bus: carries read/write, interrupt, clock signals

Common peripheral buses:
- AHB/APB (ARM AMBA): on-chip bus for SoC peripherals
- PCIe: high-speed point-to-point for cards/SSDs
- USB: universal serial bus for external peripherals
- I2C, SPI, UART: low-speed embedded peripheral buses`,
    ['Hardware']),

  card('seed-mux', 'Multiplexer (MUX)',
    `Combinational circuit that selects one of N inputs and routes it to a single output based on select lines.

- 2:1 MUX needs 1 select line; 4:1 needs 2; 8:1 needs 3
- Used in: data path selection, GPIO alternate function selection, address decoding
- Demultiplexer (DEMUX): opposite — 1 input → N outputs
- Pin multiplexing in MCUs: same physical pin can be GPIO, SPI_MOSI, UART_TX, etc. — configured via alternate function registers`,
    ['Hardware']),

  card('seed-drivers', 'Device Drivers',
    `Software layer that abstracts hardware and provides a standard interface to the OS or application.

Layers (Linux example):
- Hardware: physical device
- Driver: handles interrupts, DMA, register reads/writes
- Kernel subsystem: block layer, network stack, input layer
- User space: /dev nodes, ioctl, read/write syscalls

Types: character device, block device, network device
Embedded: bare-metal drivers are often just HAL (Hardware Abstraction Layer) functions that manipulate peripheral registers directly.`,
    ['Firmware']),

  // ── OS: Processes & Threads ────────────────────────────────────────────────
  card('seed-processthread', 'Process vs Thread',
    `Process: independent program with its own virtual address space, file descriptors, and resources.
- Created via fork() (Unix) or CreateProcess() (Windows)
- Isolated from other processes (requires IPC to communicate)
- Context switch is expensive (full address space switch)

Thread: lightweight unit of execution within a process; shares the process's address space.
- Shares heap, globals, open files with sibling threads
- Has its own stack and registers
- Context switch is cheaper than process switch
- Requires synchronization (mutexes) to avoid races`,
    ['OS']),

  card('seed-contextswitch', 'Context Switch',
    `The OS suspending one process/thread and resuming another.

Steps:
1. Save current state: PC, registers, stack pointer → PCB
2. Run scheduler to pick next task
3. Restore next task's state from its PCB
4. Resume execution

Causes: timer interrupt (preemption), blocking syscall, yield()
Cost: ~1–10 µs; involves cache thrashing, TLB flush (on process switch)
Minimized by: fewer processes, pinning threads to cores, avoiding blocking`,
    ['OS']),

  card('seed-pcb', 'Process Control Block (PCB)',
    `OS data structure storing all information about a process.

Contains:
- Process ID (PID) and parent PID
- Process state (running, ready, blocked, zombie)
- CPU register values (saved on context switch)
- Program counter
- Stack pointer
- Memory maps (page table pointer)
- Open file descriptors
- Scheduling priority and accounting info
- Signal handlers

The PCB is created on fork() and destroyed on exit().`,
    ['OS']),

  card('seed-concurrency', 'Concurrency vs Parallelism',
    `Concurrency: dealing with multiple tasks at the same time (interleaved execution on 1 core).
- Tasks make progress by time-slicing; only 1 runs at any instant
- About structure and coordination

Parallelism: executing multiple tasks simultaneously (multiple cores).
- True simultaneous execution
- About performance

Example: a web server is concurrent (handles many requests at once via async I/O) even on 1 core.
With 8 cores, it can also be parallel.`,
    ['OS']),

  card('seed-multithreading', 'Multithreading',
    `Running multiple threads within a process to achieve concurrency or parallelism.

Benefits: better CPU utilization, responsive UI (UI thread + worker thread), easy shared-memory communication.
Challenges: race conditions, deadlocks, priority inversion.

Models:
- 1:1 (kernel threads): each user thread = 1 kernel thread; true parallelism, more overhead
- M:N (green threads): M user threads multiplexed on N kernel threads; lower overhead, complex

In C: POSIX threads (pthread_create, pthread_join, pthread_mutex_*)`,
    ['OS']),

  // ── OS: IPC & Scheduling ───────────────────────────────────────────────────
  card('seed-ipc', 'IPC (Inter-Process Communication)',
    `Mechanisms for processes to communicate and share data.

Types:
- Pipes: unidirectional byte stream; unnamed (parent↔child) or named (any processes)
- Message queues: structured messages passed between processes
- Shared memory: processes map same physical memory → fastest IPC; needs synchronization
- Sockets: network-style communication; works across machines (TCP/UDP) or locally (Unix sockets)
- Signals: asynchronous notifications (SIGINT, SIGSEGV, SIGUSR1)
- Semaphores: synchronization primitives (counting or binary)
- Memory-mapped files: file backed shared memory`,
    ['OS']),

  card('seed-priorityinversion', 'Priority Inversion',
    `Situation where a high-priority task is blocked by a low-priority task that holds a shared resource.

Classic scenario:
1. Low-priority task L acquires mutex M
2. High-priority task H tries to acquire M → blocks
3. Medium-priority task Mx preempts L (Mx doesn't need M)
4. H waits indefinitely while Mx runs — priority "inverted"

Real example: Mars Pathfinder (1997) — caused by priority inversion in VxWorks.

Solution: Priority Inheritance — temporarily boost L's priority to H's while L holds M.`,
    ['OS']),

  card('seed-priorityinheritance', 'Priority Inheritance',
    `Synchronization protocol to prevent priority inversion.

Rule: when a low-priority task holds a mutex needed by a higher-priority task, the low-priority task temporarily inherits the high priority until it releases the mutex.

This ensures the blocking task runs to completion quickly and the high-priority task resumes as soon as possible.

Supported by: POSIX (PTHREAD_PRIO_INHERIT), FreeRTOS mutexes, VxWorks.
Priority ceiling protocol: a stronger alternative — tasks inherit the ceiling priority of any mutex they might acquire.`,
    ['OS']),

  card('seed-scheduling', 'Process Scheduling Algorithms',
    `FCFS (First Come First Served): tasks run in arrival order; simple but causes convoy effect (long task blocks all others). Non-preemptive.

Round Robin (RR): each task gets a fixed time quantum; then preempted and placed at back of queue. Fair, good for interactive systems. Quantum size matters.

SJF (Shortest Job First): run shortest task first; optimal average wait time but requires knowing burst time. Can starve long tasks.

Priority Scheduling: highest priority runs first. Can cause starvation of low-priority tasks (fix with aging).

Multilevel Queue: separate queues per priority class; e.g. real-time > interactive > batch.

EDF (Earliest Deadline First): RTOS scheduling; run task with nearest deadline first. Optimal for real-time.`,
    ['OS']),

  card('seed-os', 'OS',
    `Operating System — software layer between hardware and user applications.

Core responsibilities:
- Process/thread management: scheduling, creation, termination
- Memory management: virtual memory, paging, allocation
- File system: file/directory abstraction over storage
- I/O management: device driver interface
- Security: access control, isolation between processes
- Networking: TCP/IP stack

Types: monolithic (Linux), microkernel (QNX), exokernel, unikernel
Kernel space vs user space: kernel runs with full hardware access; user processes are restricted.`,
    ['OS']),

  card('seed-rtos', 'RTOS',
    `Real-Time Operating System — OS that guarantees task completion within defined time bounds (deadlines).

Hard real-time: missing a deadline = system failure (airbag controller, ABS brakes).
Soft real-time: occasional deadline misses tolerable (video streaming, audio).

Key features:
- Deterministic scheduling (typically priority-based preemptive with EDF or RM)
- Low interrupt latency (< 1 µs typical)
- Small footprint (fits on MCU with KB of RAM)
- Tick-based or tickless (tickless saves power)

Examples: FreeRTOS, Zephyr, ThreadX (Azure RTOS), VxWorks, QNX, embOS`,
    ['OS']),

  card('seed-lfu', 'LFU (Least Frequently Used)',
    `Cache eviction policy: evict the item with the lowest access count when the cache is full.

- Keeps frequently accessed items in cache
- Disadvantage: stale popular items that were accessed a lot in the past but are no longer needed stay in cache ("cache pollution")
- More complex to implement than LRU (need frequency counter per item)
- Used in: some CPU cache replacement policies, database buffer pools`,
    ['OS']),

  card('seed-lru', 'LRU (Least Recently Used)',
    `Cache eviction policy: evict the item that was accessed least recently.

- Good approximation of optimal eviction (OPT/Bélády)
- Implementation: doubly linked list + hash map → O(1) get/put
  - On access: move item to head of list
  - On eviction: remove item at tail
- Used in: OS page replacement, CPU caches (approximate), Redis, browser caches`,
    ['OS']),

  // ── OS: Synchronization ───────────────────────────────────────────────────
  card('seed-semaphore', 'Semaphore',
    `Synchronization primitive with an integer counter and two atomic operations.

wait() / P(): decrement counter; if < 0, block the calling thread.
signal() / V(): increment counter; if waiting threads, unblock one.

Binary semaphore (counter = 0 or 1): works like a mutex but has no ownership — any thread can signal it.
Counting semaphore: controls access to a pool of N resources (e.g. 5 database connections).

Key difference from mutex: semaphore has no "owner" — useful for signaling between threads (producer/consumer).`,
    ['OS']),

  card('seed-mutex', 'Mutex',
    `Mutual Exclusion lock — binary lock with ownership semantics.

- Only the thread that locked it can unlock it (unlike binary semaphore)
- Prevents multiple threads from entering a critical section simultaneously
- Operations: lock() / unlock()

Types:
- Non-recursive: same thread locking twice → deadlock
- Recursive: same thread can lock multiple times (must unlock same number of times)
- Timed: lock with timeout to prevent indefinite blocking

Priority inheritance: POSIX mutexes support PTHREAD_PRIO_INHERIT to prevent priority inversion.`,
    ['OS']),

  card('seed-spinlock', 'Spinlock / Busy Wait',
    `Synchronization primitive where a thread repeatedly checks a condition in a loop (busy loop) instead of sleeping.

while (lock_is_held) { /* spin */ }  // busy wait

Advantages: no context switch overhead; good when critical section is very short.
Disadvantages: wastes CPU cycles; bad for long waits or single-core systems.

Used in: OS kernel code, interrupt handlers (cannot sleep in interrupt context), low-level SMP synchronization.
In RTOS/embedded: often implemented with atomic test-and-set instructions.`,
    ['OS']),

  card('seed-criticalsection', 'Critical Section Problem',
    `A region of code that accesses shared resources and must not be executed by more than one thread simultaneously.

Requirements for a correct solution:
1. Mutual exclusion: only one process in critical section at a time
2. Progress: if no process is in the CS, a process wanting to enter must be allowed
3. Bounded waiting: a process must eventually enter the CS (no starvation)

Solutions: mutex, semaphore, Peterson's algorithm (software), disable interrupts (single-core bare-metal)`,
    ['OS']),

  card('seed-deadlock', 'Deadlock',
    `Situation where two or more threads/processes are each waiting for a resource held by another — none can proceed.

Coffman conditions (all four must hold):
1. Mutual exclusion: resources are non-shareable
2. Hold and wait: a thread holds one resource while waiting for another
3. No preemption: resources cannot be forcibly taken
4. Circular wait: A waits for B, B waits for A (cycle)

Prevention: ensure at least one condition cannot hold.
Detection & recovery: allow deadlocks, detect cycles, kill a thread.
Avoidance: Banker's algorithm (check safe state before granting resources).`,
    ['OS']),

  card('seed-starvation', 'Starvation',
    `A thread/process is perpetually denied the resources it needs to make progress because other processes keep getting them first.

Common cause: priority scheduling where low-priority tasks never run because high-priority tasks always exist.

Fix: aging — gradually increase the priority of waiting tasks over time so they eventually get scheduled.

Differs from deadlock: a starved thread CAN eventually run (if competing tasks finish or priorities change); a deadlocked thread cannot.`,
    ['OS']),

  card('seed-reentrancy', 'Reentrancy',
    `A function is reentrant if it can be interrupted mid-execution and safely called again (recursively or from an ISR) before the first call completes.

Reentrant requirements:
- Uses only local variables (stack-allocated)
- Does not modify global/static data
- Does not call non-reentrant functions (e.g. malloc, printf)
- Does not use hardware resources without protecting them

Critical in embedded/RTOS: ISRs can interrupt main code; if they call the same function, shared state corrupts.
Non-reentrant example: strtok() (uses internal static pointer).`,
    ['OS']),

  card('seed-race', 'Race Condition',
    `A bug where the program output depends on the non-deterministic ordering of concurrent operations.

Example:
  Thread A: temp = x + 1
  Thread B: temp = x + 1
  Thread A: x = temp   // x = 1
  Thread B: x = temp   // x = 1, should be 2!

Fix: protect shared state with a mutex or use atomic operations (e.g. atomic_fetch_add()).

Data race: concurrent unsynchronized access to the same memory where at least one access is a write — undefined behavior in C/C++.`,
    ['OS']),

  card('seed-readerwriter', 'Reader-Writer Problem',
    `Classic synchronization problem: multiple readers can access shared data simultaneously, but writers need exclusive access.

Rules:
- Multiple readers: allowed simultaneously
- Writer: exclusive access; no readers or other writers
- Readers-preference: new readers can jump ahead of waiting writers → can starve writers
- Writers-preference: once a writer waits, no new readers admitted → can starve readers
- Fair: FIFO ordering

Solution using two semaphores and a counter:
- rw_mutex: exclusive lock for writers
- mutex: protects reader_count
- reader_count: number of active readers; first reader acquires rw_mutex, last releases it`,
    ['OS']),

  // ── OS: Memory management ─────────────────────────────────────────────────
  card('seed-segmentation', 'Segmentation',
    `Memory management scheme dividing the address space into variable-size segments (code, data, stack, heap).

- Each segment has a base address and limit
- Segment table maps logical (segment, offset) to physical address
- Provides protection (each segment has permissions)
- Problem: external fragmentation — free memory scattered in non-contiguous chunks

Often combined with paging (segments divided into pages) to get both logical structure and efficient allocation.`,
    ['OS']),

  card('seed-contiguousalloc', 'Contiguous Memory Allocation',
    `Process is loaded into a single contiguous block of physical RAM.

Schemes:
- Fixed partitioning: RAM divided into fixed-size partitions; simple but causes internal fragmentation
- Variable partitioning: partitions sized to fit each process; no internal fragmentation but causes external fragmentation

Allocation strategies:
- First fit: allocate first hole that's large enough
- Best fit: smallest hole that fits (minimizes wasted space but slow, increases fragmentation)
- Worst fit: largest hole (leaves large leftover holes)

Mostly replaced by paging/segmentation in modern OSes.`,
    ['OS']),

  card('seed-locality', 'Locality of Reference',
    `Tendency for programs to access the same set of memory locations repeatedly over a short period.

Temporal locality: recently accessed data is likely to be accessed again soon.
→ Motivates caching (keep recently used data in L1/L2 cache)

Spatial locality: data near recently accessed locations is likely to be accessed soon.
→ Motivates cache lines (fetch 64 bytes at a time, not just 1 byte)
→ Array iteration is cache-friendly; random pointer chasing is not

Designing for locality: contiguous data structures (arrays > linked lists), loop tiling for matrix operations.`,
    ['OS']),

  card('seed-pageframe', 'Page vs Frame',
    `Page: a fixed-size block in virtual memory (logical address space).
Frame: a fixed-size block in physical RAM.

They are the same size (typically 4KB).

The page table maps virtual page numbers → physical frame numbers.
Multiple processes can have their pages mapped to different frames, giving each its own isolated virtual address space.

Page in but frame: RAM is full → OS must evict a frame (page replacement policy: LRU, clock, etc.).`,
    ['OS']),

  card('seed-filesystems', 'Filesystems (FAT, LittleFS, SPIFFS)',
    `FAT (File Allocation Table):
- Simple linked-list filesystem; FAT12/16/32 variants
- No journaling → corruption risk on power loss
- Compatible with nearly every OS
- Used on SD cards, USB drives

LittleFS:
- Designed for embedded MCUs with NOR flash
- Power-loss resilient (COW + checksums)
- Wear leveling built in
- Suited for: ESP32, STM32 with external flash

SPIFFS (SPI Flash File System):
- Older ESP32/ESP8266 filesystem
- Flat (no directories), no wear leveling
- Largely replaced by LittleFS`,
    ['Software']),

  // ── Number Representation ─────────────────────────────────────────────────
  card('seed-twoscomplement', "Two's Complement",
    `Standard way to represent signed integers in binary.

To negate a number: invert all bits, then add 1.
Example: +5 = 0101 → invert = 1010 → +1 = 1011 = -5 ✓

Properties:
- One representation for zero (unlike one's complement)
- MSB = sign bit (0 = positive, 1 = negative)
- Range for N bits: -2^(N-1) to 2^(N-1) - 1
  - 8-bit: -128 to +127
  - 32-bit: -2,147,483,648 to +2,147,483,647
- Addition/subtraction work identically for signed and unsigned — hardware reuse`,
    ['Software']),

  card('seed-binaryarith', 'Binary Arithmetic',
    `Addition: same as decimal but carry at 2 instead of 10.
  1011 + 0110 = 10001  (11 + 6 = 17)

Subtraction: A - B = A + (-B) using two's complement.

Multiplication: repeated addition; shift-and-add algorithm.
  1011 × 0011: (1011 << 1) + (1011 << 0) = 10110 + 1011 = 100001 (33)

Division: repeated subtraction or shift-and-subtract.

Overflow detection:
- Unsigned: carry out of MSB
- Signed: carry into MSB ≠ carry out of MSB (or simply: result sign wrong)`,
    ['Software']),

  card('seed-floatingpoint', 'Floating Point (IEEE 754)',
    `Standard for representing real numbers in binary.

Format (32-bit float): sign (1 bit) | exponent (8 bits, biased +127) | mantissa (23 bits)
Value = (-1)^sign × 1.mantissa × 2^(exponent - 127)

Example: 0 10000000 10000000000000000000000 = +1 × 1.5 × 2^1 = 3.0

Special values:
- 0: exponent=0, mantissa=0
- ±Inf: exponent=0xFF, mantissa=0
- NaN: exponent=0xFF, mantissa≠0

Precision: float = ~7 decimal digits; double = ~15 decimal digits.
Gotcha: floating point is not exact — 0.1 + 0.2 ≠ 0.3 in binary!
Avoid in embedded if no FPU — use fixed-point arithmetic instead.`,
    ['Software']),

  // ── C Language ─────────────────────────────────────────────────────────────
  card('seed-cpointers', 'C Pointers',
    `A pointer stores the memory address of another variable.

int x = 5;
int *p = &x;   // p holds address of x
*p = 10;       // dereference: sets x = 10

Pointer arithmetic: p + 1 advances by sizeof(*p) bytes.
Null pointer: int *p = NULL; (never dereference)
Void pointer: void *p; — generic pointer, must cast before dereferencing
Function pointer: int (*fp)(int, int); — points to a function
Double pointer: int **pp; — pointer to pointer (used for 2D arrays, output params)

Common bugs: dangling pointer (pointing to freed memory), buffer overflow, uninitialized pointer.`,
    ['Software']),

  card('seed-cstructs', 'C Structs',
    `User-defined composite data type grouping related variables.

typedef struct {
    uint8_t  id;
    uint16_t value;
    float    temperature;
} SensorData_t;

SensorData_t s = {.id = 1, .value = 100, .temperature = 36.6f};

Padding: compiler may add bytes between fields for alignment.
  sizeof(SensorData_t) may be > 1+2+4 = 7 due to padding.
  Use __attribute__((packed)) or #pragma pack to eliminate padding (watch for unaligned access).

Bit fields: struct { uint8_t flag:1; uint8_t count:7; }; — packs into 1 byte.`,
    ['Software']),

  card('seed-cenums', 'C Enums',
    `Named integer constants that improve code readability.

typedef enum {
    STATE_IDLE = 0,
    STATE_RUNNING,
    STATE_ERROR,
} AppState_t;

- Values auto-increment from previous (STATE_RUNNING = 1, STATE_ERROR = 2)
- Underlying type is int (or compiler-chosen)
- Use for state machines, command codes, error codes
- In C++ scoped enums (enum class) prevent name collisions`,
    ['Software']),

  card('seed-ckeywords', 'C: const, volatile, static',
    `const: variable value cannot be modified after initialization.
  const int MAX = 100;  // compile-time constant
  const uint8_t *p;     // pointer to const data (can't modify *p)
  uint8_t * const p;    // const pointer (can't change p itself)

volatile: tells compiler not to optimize away reads/writes — value can change outside program flow.
  volatile uint32_t *reg = (uint32_t*)0x40020014;  // hardware register
  volatile bool flag;  // modified by ISR
  Without volatile: compiler may cache in register and miss hardware updates.

static:
  - Inside function: variable persists across calls (initialized once)
  - At file scope: variable/function is private to translation unit (internal linkage)
  - In class (C++): shared across all instances`,
    ['Software']),

  card('seed-cbitops', 'C Bit Operations',
    `Essential for embedded register manipulation.

Set bit N:    reg |=  (1U << N);
Clear bit N:  reg &= ~(1U << N);
Toggle bit N: reg ^=  (1U << N);
Check bit N:  if (reg & (1U << N)) { ... }
Read field:   val = (reg >> SHIFT) & MASK;
Write field:  reg = (reg & ~(MASK << SHIFT)) | ((val & MASK) << SHIFT);

Shift rules:
- Left shift (<<): multiply by 2 per shift
- Right shift (>>): divide by 2; logical (fills 0) for unsigned, arithmetic (fills sign bit) for signed
- Always use 1U (unsigned) to avoid undefined behavior in shifts`,
    ['Software']),

  card('seed-cmalloc', 'malloc / free / Memory Management in C',
    `Dynamic heap allocation.

void *malloc(size_t n)     — allocate n uninitialized bytes; returns NULL on failure
void *calloc(size_t n, size_t sz) — allocate n×sz zeroed bytes
void *realloc(void *p, size_t n) — resize allocation
void  free(void *p)        — release allocation (double-free = undefined behavior)

Rules:
- Always check for NULL after malloc
- Every malloc must have exactly one free
- Don't use freed memory (dangling pointer)
- Don't access beyond allocation (buffer overflow)

Embedded: malloc is often avoided in bare-metal/RTOS — use static buffers or RTOS memory pools for deterministic behavior and to avoid fragmentation.`,
    ['Software']),

  // ── Data Structures & Algorithms ──────────────────────────────────────────
  card('seed-array', 'Array',
    `Contiguous block of elements of the same type, accessed by index in O(1).

- Random access: O(1)
- Search (unsorted): O(n); sorted: O(log n) with binary search
- Insert/delete at end: O(1) amortized; at arbitrary position: O(n) (shift elements)
- Cache-friendly (spatial locality)

Dynamic array (vector): doubles capacity on overflow; amortized O(1) append.
Fixed-size arrays preferred in embedded to avoid heap allocation.`,
    ['Software']),

  card('seed-linkedlist', 'Linked List',
    `Sequence of nodes where each node holds a value and a pointer to the next node.

Singly linked: next pointer only.
Doubly linked: next + prev pointers; O(1) delete given node.

Tradeoffs vs array:
- Insert/delete at known position: O(1) (just update pointers)
- Random access: O(n) — must traverse from head
- Extra memory per node (pointer overhead)
- Poor cache locality (nodes scattered in heap)

Used for: OS ready queues, free lists, stacks/queues when size is dynamic.`,
    ['Software']),

  card('seed-stack', 'Stack',
    `LIFO (Last In First Out) data structure.

Operations: push (add to top), pop (remove from top), peek (read top) — all O(1).
Implemented with: array (fixed size) or linked list.

Uses:
- Call stack: function call frames, local variables, return addresses
- Expression evaluation, undo operations, DFS traversal
- Buffer for interrupt service routines in embedded systems`,
    ['Software']),

  card('seed-queue', 'Queue',
    `FIFO (First In First Out) data structure.

Operations: enqueue (add to back), dequeue (remove from front) — both O(1).
Implemented with: circular array or doubly linked list.

Variants:
- Priority queue: dequeue returns highest-priority item; backed by heap; O(log n) operations
- Deque (double-ended queue): insert/remove from both ends

Uses: OS process/task scheduling, message passing, BFS traversal, interrupt/event queues in embedded RTOS.`,
    ['Software']),

  card('seed-hashtable', 'Hash Table',
    `Data structure for O(1) average-case key lookup, insert, and delete.

Hash function: maps key → bucket index.
Collision handling:
- Chaining: each bucket is a linked list
- Open addressing: probe for next empty slot (linear, quadratic, double hashing)

Load factor = n/m (items/buckets); rehash when load factor exceeds threshold (~0.75).
Worst case: O(n) if all keys collide; O(1) amortized average.

Uses: symbol tables, caches, dictionaries, deduplication.
C: no built-in hash table; use uthash library or custom implementation.`,
    ['Software']),

  card('seed-bst', 'Binary Search Tree (BST)',
    `Binary tree where left child < node < right child (for all nodes).

Operations (balanced):
- Search: O(log n)
- Insert: O(log n)
- Delete: O(log n)
- In-order traversal: produces sorted output O(n)

Worst case (degenerate/sorted input): O(n) — tree becomes a linked list.
Self-balancing variants: AVL tree (strict balance, fast lookup), Red-Black tree (used in Linux kernel, C++ std::map, Java TreeMap).`,
    ['Software']),

  card('seed-bigo', 'Big O Notation',
    `Describes the asymptotic time or space complexity of an algorithm as input size n grows.

Common complexities (best to worst):
O(1)       — constant (hash lookup, array access)
O(log n)   — logarithmic (binary search, balanced BST)
O(n)       — linear (linear scan)
O(n log n) — linearithmic (merge sort, heap sort)
O(n²)      — quadratic (bubble/insertion/selection sort)
O(2^n)     — exponential (naive recursive Fibonacci)
O(n!)      — factorial (brute-force TSP)

Rules: drop constants (3n → O(n)), drop lower-order terms (n²+n → O(n²)).`,
    ['Software']),

  card('seed-sorting', 'Sorting Algorithms',
    `Comparison-based sorts:
- Bubble sort: O(n²) avg/worst, O(1) space — swap adjacent; simple, never use in practice
- Selection sort: O(n²), O(1) space — find min, swap to front
- Insertion sort: O(n²) avg, O(n) best (nearly sorted), O(1) space — good for small/nearly sorted arrays
- Merge sort: O(n log n) all cases, O(n) space — divide & conquer, stable, good for linked lists
- Quick sort: O(n log n) avg, O(n²) worst, O(log n) space — fastest in practice, not stable
- Heap sort: O(n log n) all cases, O(1) space — not stable, worse cache behavior than quicksort

Non-comparison: Counting sort, Radix sort — O(n) for limited key ranges.`,
    ['Software']),

  card('seed-graphtraversal', 'BFS and DFS',
    `BFS (Breadth-First Search):
- Explores level by level using a queue
- Finds shortest path (unweighted graph)
- Time: O(V+E), Space: O(V)

DFS (Depth-First Search):
- Explores as deep as possible using a stack (or recursion)
- Used for: topological sort, cycle detection, connected components, maze solving
- Time: O(V+E), Space: O(V)

Binary search:
- Search sorted array in O(log n) by halving the search space each step
- mid = left + (right - left) / 2  ← avoids integer overflow`,
    ['Software']),

  card('seed-binarysearch', 'Binary Search',
    `Efficiently search a sorted array in O(log n).

Algorithm:
  left = 0, right = n - 1
  while (left <= right):
    mid = left + (right - left) / 2
    if arr[mid] == target: return mid
    if arr[mid] < target:  left = mid + 1
    else:                  right = mid - 1
  return -1  // not found

Key: use left + (right - left) / 2 (not (left + right) / 2) to prevent overflow.
Precondition: array must be sorted.`,
    ['Software']),

  // ── Electronics ────────────────────────────────────────────────────────────
  card('seed-resistor', 'Resistor & Ohm\'s Law',
    `Resistor: passive component that opposes current flow.

Ohm's Law: V = I × R
  V = voltage (volts), I = current (amps), R = resistance (ohms Ω)

Power: P = V × I = I²R = V²/R

Series: R_total = R1 + R2 + ... (same current, voltages add)
Parallel: 1/R_total = 1/R1 + 1/R2 + ... (same voltage, currents add)

Voltage divider: V_out = V_in × R2 / (R1 + R2) — used for level shifting, ADC input scaling.`,
    ['Electronics']),

  card('seed-capacitor', 'Capacitor',
    `Passive component that stores energy in an electric field.

Capacitance: C = Q/V (farads F)
Current: I = C × dV/dt — resists sudden voltage changes

Time constant: τ = R × C (seconds) — 63% charge in one τ, fully charged in ~5τ

Uses in embedded:
- Power supply decoupling: bypass capacitor (100nF ceramic) on every IC power pin to absorb transients
- Filtering: RC low-pass filter smooths PWM output or ADC input
- Energy storage: bulk capacitor for brief power interruptions

Series: 1/C_total = 1/C1 + 1/C2
Parallel: C_total = C1 + C2`,
    ['Electronics']),

  card('seed-inductor', 'Inductor',
    `Passive component that stores energy in a magnetic field.

Inductance: L (henries H)
Voltage: V = L × dI/dt — resists sudden current changes

Time constant: τ = L/R

Uses:
- Switching power supplies (buck/boost converters): stores and releases energy each switching cycle
- EMI filtering: common-mode chokes, ferrite beads suppress high-frequency noise
- Impedance matching in RF circuits

Series: L_total = L1 + L2
Parallel: 1/L_total = 1/L1 + 1/L2`,
    ['Electronics']),

  card('seed-opamp', 'Op-Amp',
    `Operational Amplifier — high-gain differential voltage amplifier.

Ideal op-amp: infinite gain, infinite input impedance, zero output impedance, zero offset.

Key configurations:
- Non-inverting amp: V_out = V_in × (1 + Rf/Rin)
- Inverting amp: V_out = -V_in × (Rf/Rin)
- Voltage follower (buffer): V_out = V_in; isolates stages
- Comparator: output swings to rail based on V+ vs V-
- Summing amp: V_out = -(V1×Rf/R1 + V2×Rf/R2)

Virtual short principle (in negative feedback): V+ ≈ V- for ideal op-amp.
Common parts: LM358, TL071, MCP6001`,
    ['Electronics']),

  card('seed-transistor', 'Transistors (BJT & MOSFET)',
    `BJT (Bipolar Junction Transistor):
- NPN or PNP; current-controlled device
- I_C = β × I_B (β = current gain, ~100–300)
- Terminals: Base, Collector, Emitter
- Used for: small-signal amplification, level shifting

MOSFET (Metal-Oxide-Semiconductor FET):
- N-channel or P-channel; voltage-controlled device
- Gate voltage controls channel conductance (no gate current in steady state)
- Terminals: Gate, Drain, Source
- Types: enhancement-mode (normally off), depletion-mode (normally on)
- Used for: digital switching (logic gates), power control, motor drivers
- R_DS(on): low for power MOSFETs (mΩ range)

Logic-level MOSFET: can be fully switched by 3.3V/5V GPIO.`,
    ['Electronics']),

  card('seed-filters', 'Filters (Low-pass, High-pass, Band-pass)',
    `Filters pass certain frequency ranges and attenuate others.

RC Low-pass filter: passes low frequencies, attenuates high.
  Cutoff frequency: f_c = 1 / (2π × R × C)
  Use: smooth PWM output into DC voltage, anti-aliasing before ADC

RC High-pass filter: passes high frequencies, attenuates low.
  Same f_c formula; swap R and C positions
  Use: remove DC offset, coupling stages

Band-pass filter: passes a range of frequencies (use LC or op-amp design).
  Use: audio, RF, sensor signal conditioning

Active filter (op-amp + RC): provides gain and sharper roll-off (Butterworth, Sallen-Key topology).`,
    ['Electronics']),

  // ── Embedded: ADC / DAC / PWM / Timers ────────────────────────────────────
  card('seed-adc', 'ADC (Analog-to-Digital Converter)',
    `Converts a continuous analog voltage into a discrete digital number.

Key parameters:
- Resolution: number of bits (8/10/12/16-bit). 12-bit → 4096 levels. Higher = finer granularity.
- Sample rate: samples per second (MSPS). Must be > 2× signal bandwidth (Nyquist theorem).
- Reference voltage (V_ref): sets the input range. Digital output = (V_in / V_ref) × 2^N
- Quantization error: ±½ LSB inherent error from digitization

Common types:
- SAR (Successive Approximation): good balance of speed/power, most common in MCUs
- Sigma-Delta: very high resolution (24-bit), slower, used in audio/sensors
- Flash ADC: very fast (GHz), expensive, low resolution

DAC (Digital-to-Analog): opposite — converts digital value to analog voltage. Used for audio output, reference generation.`,
    ['Electronics']),

  card('seed-pwm', 'PWM (Pulse Width Modulation)',
    `Technique to encode an analog value as a digital signal's duty cycle.

Duty cycle = (time high / period) × 100%
- 0% = always low, 100% = always high, 50% = half voltage equivalent

Frequency: how many cycles per second (kHz–MHz range).
Resolution: number of steps for duty cycle control (8/16/32-bit timer).

Uses:
- LED dimming: 1kHz, vary duty cycle
- Motor control: vary effective voltage to motor
- DAC equivalent: PWM + RC low-pass filter → smooth DC voltage
- Servo control: 50Hz, 1–2ms pulse width encodes angle

Configured via timer peripheral: ARR (auto-reload) sets period, CCR (capture-compare) sets duty cycle.`,
    ['Electronics']),

  card('seed-timers', 'Timers & Counters',
    `Hardware peripheral that counts clock cycles, generating events based on time.

Modes:
- Periodic (overflow interrupt): fires ISR every N cycles → RTOS tick, PWM
- One-shot: fires once after timeout → watchdog reset, timeout detection
- Input capture: records timestamp when external edge occurs → measure pulse width, frequency
- Output compare / PWM: toggles output pin at compare match

Key registers (ARM Cortex-M example):
- PSC (prescaler): divides input clock
- ARR (auto-reload): sets period (overflow value)
- CCR (capture-compare): sets duty cycle or capture timestamp
- CNT: current counter value

SysTick: 24-bit countdown timer in every Cortex-M core; used for RTOS scheduler tick.`,
    ['Hardware']),

  card('seed-watchdog', 'Watchdog Timer',
    `Hardware timer that resets the MCU if not periodically "kicked" (refreshed) by software — detects software lockups.

How it works:
1. WDT counts down from a preset value
2. Software must write a specific value to the WDT register before it reaches zero (kick/feed)
3. If software hangs, misses the kick, counter reaches zero → system reset

Types:
- Standard (WWDT): kick at any time before timeout
- Window WDT (WWDT): must kick within a specific time window (not too early, not too late) — catches software running too fast too

Independent WDT: runs on its own clock (LSI ~32kHz); survives main clock failure.
Use in embedded: always enable in production; disable during JTAG debugging if it interferes.`,
    ['Firmware']),

  card('seed-isr', 'ISR Best Practices',
    `Interrupt Service Routine — handler called by hardware when an interrupt fires.

Rules for embedded ISRs:
1. Keep it short: do minimal work; defer heavy processing to main loop or task via flag/queue
2. No blocking: never call delay(), sleep(), or block on a mutex (can cause priority inversion or deadlock)
3. Use volatile: variables shared between ISR and main code must be volatile
4. Atomic access: use critical sections (disable/enable IRQ) when reading multi-byte variables modified in ISR
5. No malloc: heap allocation in ISR is unsafe (non-reentrant allocators)
6. Clear the interrupt flag: always clear the peripheral's interrupt flag at start of ISR or it will re-fire immediately

Latency: time from interrupt trigger to first ISR instruction. Cortex-M: ~12 cycles (with FPU context save).`,
    ['Firmware']),

  card('seed-nvic', 'NVIC / Interrupt Priority (ARM Cortex-M)',
    `NVIC (Nested Vectored Interrupt Controller) — ARM Cortex-M hardware that manages interrupts.

Features:
- Supports up to 240 external interrupts + 16 system exceptions
- Each IRQ has a configurable priority (0 = highest)
- Nested interrupts: higher-priority ISR can preempt a lower-priority one
- Tail-chaining: back-to-back ISRs without full context restore (saves cycles)

Key concepts:
- Priority grouping: split priority bits into preempt priority + sub-priority
- BASEPRI register: mask all interrupts below a threshold (used by RTOS critical sections)
- PRIMASK: globally disable/enable all interrupts (locking critical sections)
- Cortex-M SysTick exception: priority can be set; typically lowest for RTOS tick`,
    ['Firmware']),

  card('seed-linkerscript', 'Linker Script & Memory Sections',
    `Linker script (*.ld) tells the linker how to map code/data sections to physical memory regions.

Key sections:
- .text: compiled code (instructions); stored in flash, executed in-place (XIP) or copied to RAM
- .rodata: read-only constants (const arrays, string literals); stored in flash
- .data: initialized global/static variables; stored in flash (initial values), copied to RAM at startup
- .bss: zero-initialized global/static variables; only size stored in flash; zeroed in RAM at startup
- .heap: dynamic allocation (malloc); grows upward
- .stack: call stack; grows downward; startup code sets SP to top of stack region

Startup code (crt0 / SystemInit) copies .data from flash to RAM and zeroes .bss before main().

Memory regions example (STM32): FLASH origin=0x08000000, RAM origin=0x20000000`,
    ['Firmware']),

  card('seed-stackoverflow', 'Stack Overflow Detection',
    `Stack overflow: stack grows into another memory region (heap, .bss, or another task's stack) → corrupts data → undefined behavior.

Detection methods:
1. Stack canary: fill end of stack with known pattern (0xDEADBEEF); check periodically or in RTOS idle task
2. MPU (Memory Protection Unit): configure a guard region at the bottom of the stack; write to it triggers a fault (HardFault/MemManage)
3. RTOS watermark: FreeRTOS uxTaskGetStackHighWaterMark() reports minimum free stack space seen
4. Static analysis: tools calculate worst-case stack depth

Prevention: allocate enough stack for worst-case call depth + ISR nesting; avoid large local arrays; use heap for large buffers.`,
    ['Firmware']),

  card('seed-powermgmt', 'Power Management (Embedded)',
    `Techniques to reduce MCU/SoC power consumption.

Sleep modes (ARM Cortex-M):
- WFI (Wait For Interrupt): CPU halted, peripherals/clocks running → wake on any interrupt
- WFE (Wait For Event): similar to WFI but also wakes on events (e.g. SEV instruction from another core)
- Deep sleep / Stop mode: most clocks off; only RTC, LPUART, WAKEUP pin active → µA range
- Standby / Shutdown: almost everything off; only WAKEUP pin or RTC wakes; RAM lost

Strategies:
- Reduce clock frequency (dynamic voltage/frequency scaling)
- Gate unused peripheral clocks
- Use DMA instead of CPU for data transfers
- Duty-cycle operation: sleep between tasks
- Tickless idle: stop RTOS tick timer during sleep (FreeRTOS configUSE_TICKLESS_IDLE)`,
    ['Firmware']),

  card('seed-soc', 'SoC (System on a Chip)',
    `Integrates a complete computing system — CPU, GPU, memory controllers, peripherals — onto a single chip.

Typical SoC components:
- One or more CPU cores (ARM Cortex-A/M/R, RISC-V)
- GPU / DSP / NPU (for ML inference)
- Memory interfaces (DDR controller, SRAM)
- Peripheral subsystem: UART, SPI, I2C, USB, Ethernet MAC, PCIe, timers
- Power management unit (PMU)
- Security: TrustZone, crypto accelerators, secure storage
- Bus fabric: AXI/AHB interconnect between all blocks

Examples: Raspberry Pi (BCM2711), STM32 (Cortex-M), NVIDIA Jetson, Apple M-series`,
    ['Hardware']),

  card('seed-cortexm', 'ARM Cortex-M',
    `Family of 32-bit RISC processor cores by ARM, optimized for microcontrollers.

Variants:
- Cortex-M0/M0+: lowest power, minimal ISA (Thumb only), no FPU — IoT sensors, simple MCUs
- Cortex-M3: Thumb-2 ISA (mix of 16/32-bit), hardware divide, no FPU — general embedded
- Cortex-M4: M3 + optional FPU + DSP instructions (SIMD, MAC) — audio, motor control
- Cortex-M7: dual-issue pipeline, L1 cache, up to 600MHz — high-performance embedded
- Cortex-M33: M4 equivalent + TrustZone security, newer designs

Key features (all Cortex-M):
- Thumb-2 ISA: compact 16-bit + full 32-bit instructions
- NVIC: nested vectored interrupt controller
- SysTick: 24-bit system timer
- MPU (optional): memory protection
- Exception model: 16 system exceptions + up to 240 IRQs`,
    ['Hardware']),

  card('seed-harvardvon', 'Harvard vs Von Neumann Architecture',
    `Von Neumann:
- Single memory space for both instructions and data
- Single bus — CPU fetches instructions and data on the same bus
- Simpler, flexible (can use same RAM for code and data)
- Bottleneck: CPU can't fetch instruction and read/write data simultaneously ("Von Neumann bottleneck")
- Examples: x86, most general-purpose CPUs

Harvard:
- Separate memory spaces and buses for instructions and data
- CPU can fetch next instruction while reading/writing data simultaneously
- Faster for fixed programs (code in flash, data in RAM)
- Examples: AVR, PIC, DSPs, ARM Cortex-M (modified Harvard — unified address space but separate instruction/data buses internally)`,
    ['Hardware']),

  card('seed-usb', 'USB',
    `Universal Serial Bus — standard for connecting peripherals to a host.

Speeds: Low Speed (1.5 Mbps), Full Speed (12 Mbps), High Speed (480 Mbps), SuperSpeed (5/10/20 Gbps USB 3.x)

Topology: host-centric tree; host initiates all transfers; devices respond.

Endpoint types:
- Control: configuration and setup (endpoint 0 on every device)
- Bulk: large data, no guaranteed timing (storage, serial)
- Interrupt: small data, guaranteed polling rate (HID — keyboard, mouse)
- Isochronous: continuous stream, no retransmit (audio, webcam)

Enumeration (plug-in sequence):
1. Device attaches, host detects
2. Host resets device, reads device descriptor
3. Host assigns address, reads config/interface/endpoint descriptors
4. Host loads driver, device is ready

Descriptors: Device, Configuration, Interface, Endpoint, String`,
    ['Hardware']),

  card('seed-crc', 'CRC (Cyclic Redundancy Check)',
    `Error detection algorithm that generates a fixed-size checksum from data using polynomial division.

How it works:
- Treat data as a binary polynomial, divide by a generator polynomial
- Remainder = CRC value appended to data
- Receiver re-computes CRC; if it doesn't match, data is corrupted

Common polynomials:
- CRC-8: 1 byte; used in simple embedded protocols, 1-Wire
- CRC-16/CCITT: 2 bytes; UART, SD cards, USB
- CRC-32: 4 bytes; Ethernet, ZIP, PNG
- CRC-32C (Castagnoli): iSCSI, SCTP

Implementation: lookup table (fast) or bit-by-bit (small code).
Not a cryptographic hash — CRC can be forged; use SHA for security.`,
    ['Firmware']),

  card('seed-pid', 'PID Controller',
    `Proportional-Integral-Derivative controller — feedback control algorithm to reach and maintain a setpoint.

output = Kp×e(t) + Ki×∫e(t)dt + Kd×de/dt

where e(t) = setpoint − measured_value (error)

Terms:
- P (Proportional): responds to current error. Large Kp = fast response but oscillation.
- I (Integral): accumulates past error. Eliminates steady-state error. Too large = windup/instability.
- D (Derivative): reacts to rate of change. Damps overshoot. Sensitive to noise.

Discrete form (embedded, sampled every dt):
  integral += e * dt
  derivative = (e - e_prev) / dt
  output = Kp*e + Ki*integral + Kd*derivative

Tuning methods: Ziegler-Nichols, manual tuning.
Uses: motor speed/position, temperature control, drone stabilization.`,
    ['Firmware']),

  card('seed-debounce', 'Debouncing',
    `Mechanical switches bounce (rapidly open/close) for 1–20ms when pressed/released, generating spurious edges.

Software debounce:
- Timer-based: on edge detected, start a timer; only register as valid press if signal is stable for N ms (e.g. 20ms)
- Counter: count consecutive same-state samples; register change after M stable reads
- FreeRTOS: read GPIO in task with vTaskDelay(20) and re-check

Hardware debounce:
- RC filter + Schmitt trigger: capacitor smooths transitions; Schmitt trigger snaps cleanly
- SR latch with SPDT switch: no bouncing with dual-throw switch

Rule of thumb: 20–50ms debounce time for most tactile buttons.`,
    ['Electronics']),

  card('seed-endianness', 'Endianness',
    `Byte order used to store multi-byte values in memory.

Little-endian: LSB at lowest address.
  0x12345678 stored as: 78 56 34 12
  Used by: x86, x86-64, ARM (default), RISC-V

Big-endian: MSB at lowest address.
  0x12345678 stored as: 12 34 56 78
  Used by: network byte order, MIPS (default), PowerPC, some ARM configs

Conversion (C):
  uint32_t swap32(uint32_t x) { return __builtin_bswap32(x); }
  htonl() / ntohl() — host-to-network / network-to-host (big-endian)

Union trick to detect endianness at runtime:
  union { uint32_t i; uint8_t b[4]; } u = {0x01020304};
  if (u.b[0] == 1) /* big-endian */ else /* little-endian */`,
    ['Software']),

  // ── Computer Architecture ─────────────────────────────────────────────────
  card('seed-pipeline', 'CPU Pipeline',
    `Technique to overlap execution of multiple instructions, like an assembly line.

Classic 5-stage RISC pipeline:
1. IF  (Instruction Fetch): read instruction from memory/cache
2. ID  (Instruction Decode): decode opcode, read registers
3. EX  (Execute): ALU operation or address calculation
4. MEM (Memory Access): load/store data memory
5. WB  (Write Back): write result to register file

Without pipeline: 5 cycles per instruction.
With pipeline: 1 instruction completes per cycle (steady state) — 5× throughput.

Modern CPUs have 10–20+ stages and execute multiple instructions per cycle (superscalar).`,
    ['Hardware']),

  card('seed-hazards', 'Pipeline Hazards',
    `Situations that prevent the pipeline from executing at 1 instruction/cycle.

Data hazard: instruction needs result of a previous instruction not yet written back.
- Fix: forwarding/bypassing (route result directly to next stage), or pipeline stall (NOP bubble)
- RAW (Read After Write): most common; instruction reads reg before previous write completes
- WAR, WAW: less common; relevant in out-of-order execution

Control hazard: branch outcome unknown; wrong instructions may be fetched.
- Fix: branch prediction, branch delay slot (MIPS), flush pipeline on misprediction

Structural hazard: two instructions need the same hardware resource simultaneously.
- Fix: add hardware (e.g. separate instruction and data caches), or stall

Stall penalty: each stall cycle = wasted throughput.`,
    ['Hardware']),

  card('seed-branchpred', 'Branch Prediction',
    `CPU technique to speculatively execute past a branch before knowing the outcome.

Without prediction: flush pipeline on every branch → several wasted cycles (branch penalty).

Static prediction: always predict taken / not taken (compiler hints like __builtin_expect).

Dynamic prediction (hardware):
- 1-bit predictor: remember last outcome
- 2-bit saturating counter: change prediction only after 2 consecutive mispredictions (better for loops)
- Branch Target Buffer (BTB): cache of branch address → predicted target address
- Tournament predictor: hybrid of multiple schemes (modern CPUs)

Misprediction penalty: ~15–20 cycles on modern out-of-order CPUs.
Impact: tight loops predict well (>99%); if/else chains predict poorly.`,
    ['Hardware']),

  card('seed-cachewritepolicy', 'Write-Through vs Write-Back Cache',
    `Policies for handling writes to cached data.

Write-through:
- Write goes to both cache AND main memory simultaneously
- Memory always up to date → simpler coherency
- Higher memory bandwidth (every write hits memory)
- Used in: simple systems, write-combining buffers

Write-back:
- Write goes to cache only; memory updated only when cache line is evicted (dirty bit set)
- Lower memory bandwidth — multiple writes to same line = one memory write
- More complex: must track dirty lines; cache flush needed before DMA or shutdown
- Used in: most modern CPUs (L1/L2)

Write allocate: on write miss, load cache line first (write-back policy).
No write allocate: write directly to memory on miss (write-through policy).`,
    ['Hardware']),

  card('seed-membarrier', 'Memory Ordering & Memory Barriers',
    `CPUs and compilers reorder memory operations for performance. This can break concurrent code.

Problem: CPU may execute loads/stores out of program order; another core sees a different ordering.

Memory barrier (fence): instruction that prevents reordering across it.
Types:
- Load barrier (lfence / DMB LD): all loads before barrier complete before any load after
- Store barrier (sfence / DMB ST): all stores before complete before any store after
- Full barrier (mfence / DMB SY): complete all memory ops before barrier before starting any after

C/C++ use:
  atomic_thread_fence(memory_order_seq_cst);
  std::atomic<T> variables imply barriers on operations

Embedded MMIO: use volatile + memory barriers or barrier intrinsics (__DSB(), __DMB()) to prevent register access reordering.`,
    ['Hardware']),

  card('seed-atomics', 'Atomic Operations',
    `Operations that complete as a single, indivisible unit — no other thread can observe a partial state.

Compare-and-Swap (CAS):
  if (*addr == expected) { *addr = new_val; return true; }
  else { expected = *addr; return false; }
  Used to implement lock-free data structures.

Test-and-Set / Fetch-and-Add / Fetch-and-Or: other common atomics.

ARM implementation: LDREX / STREX (load-link / store-conditional):
  LDREX: load + mark address as exclusive
  STREX: store only if exclusive monitor still set; fails if another core wrote to address

C11/C++11 atomics:
  atomic_int x;
  atomic_fetch_add(&x, 1);  // thread-safe increment

Use: lock-free queues, reference counting, spinlocks, flags shared between ISR and main.`,
    ['Hardware']),

  card('seed-superscalar', 'Superscalar & Out-of-Order Execution',
    `Superscalar: CPU fetches and executes multiple instructions per clock cycle using multiple execution units.
- 2-wide, 4-wide, 8-wide = 2, 4, 8 instructions per cycle theoretically
- Requires no data dependencies between parallel instructions

Out-of-order (OoO) execution: CPU reorders instructions dynamically to avoid stalls.
- Instruction window (ROB — reorder buffer): holds in-flight instructions
- Scheduler: picks instructions whose operands are ready, regardless of program order
- Commit: results committed in original program order (maintains correct visible behavior)

Effect on embedded: deterministic timing becomes very hard to calculate on OoO cores (hard real-time prefers in-order cores like Cortex-R series).`,
    ['Hardware']),

  card('seed-riscv', 'RISC-V',
    `Open, royalty-free RISC instruction set architecture (ISA) developed at UC Berkeley.

Key properties:
- Modular: base integer ISA (RV32I / RV64I) + optional extensions
  - M: integer multiply/divide
  - F/D: single/double precision float
  - A: atomic operations
  - C: compressed (16-bit) instructions
  - V: vector (SIMD)
- Simple, clean design: 32 registers, ~47 base instructions
- No license fees → used in open-source chips, custom silicon, academia

Growing adoption:
- SiFive, Western Digital drives, ESP32-C3 (RISC-V MCU), StarFive VisionFive (Linux SBC)
- Competing with ARM in embedded and server markets`,
    ['Hardware']),

  // ── Networking (IoT-relevant) ─────────────────────────────────────────────
  card('seed-arp', 'ARP (Address Resolution Protocol)',
    `Maps an IP address to a MAC address on a local network (Layer 2 → Layer 3 bridge).

Process:
1. Host A wants to send to IP 192.168.1.5 but doesn't know its MAC
2. A broadcasts ARP Request: "Who has 192.168.1.5? Tell 192.168.1.1"
3. Host B (192.168.1.5) replies with its MAC address
4. A caches the IP→MAC mapping in its ARP table

ARP table: short-lived cache (typically 20 min); stale entries expire.
Gratuitous ARP: host announces its own IP→MAC (used on startup and IP change).
ARP spoofing: attacker sends fake ARP replies to redirect traffic (man-in-the-middle).`,
    ['Networking']),

  card('seed-dhcp', 'DHCP (Dynamic Host Configuration Protocol)',
    `Automatically assigns IP addresses and network configuration to devices on a network.

DORA process (UDP, port 67/68):
1. Discover: client broadcasts "I need an IP address"
2. Offer: server offers an IP (with lease time, subnet mask, gateway, DNS)
3. Request: client broadcasts "I accept this offer from server X"
4. Acknowledge: server confirms the lease

Lease time: client must renew before expiry (typically renews at 50% of lease).
DHCP Relay: forwards DHCP broadcasts across subnets to a centralized server.
Static DHCP: server always assigns the same IP to a given MAC address.`,
    ['Networking']),

  card('seed-dns', 'DNS (Domain Name System)',
    `Translates human-readable domain names (google.com) to IP addresses.

Hierarchy: Root → TLD (.com, .org) → Authoritative nameserver → IP

Resolution process (recursive):
1. Client queries local resolver (ISP or 8.8.8.8)
2. Resolver queries root → gets .com nameserver
3. Queries .com nameserver → gets google.com nameserver
4. Queries google.com nameserver → gets IP address
5. Resolver caches and returns IP to client

Record types:
- A: domain → IPv4 address
- AAAA: domain → IPv6 address
- CNAME: alias → another domain
- MX: mail server for domain
- TXT: arbitrary text (SPF, DKIM)
- PTR: reverse DNS (IP → domain)

Port: UDP 53 (queries), TCP 53 (zone transfers, large responses).`,
    ['Networking']),

  card('seed-mqtt', 'MQTT',
    `Message Queuing Telemetry Transport — lightweight pub/sub messaging protocol for IoT.

Architecture:
- Broker: central server (e.g. Mosquitto, AWS IoT) routes messages
- Publisher: device that publishes messages to a topic
- Subscriber: device that subscribes to topics and receives messages

Topics: hierarchical strings (e.g. "home/bedroom/temperature").
  Wildcards: + (single level), # (multi-level)

QoS levels:
- QoS 0: at most once (fire and forget)
- QoS 1: at least once (ACK required, may duplicate)
- QoS 2: exactly once (4-way handshake)

Features: persistent sessions, retained messages (broker stores last value), Last Will and Testament (LWT — message published if client disconnects unexpectedly).
Port: 1883 (plain), 8883 (TLS). Protocol: TCP.`,
    ['Networking']),

  card('seed-tls', 'TLS / SSL',
    `Transport Layer Security — cryptographic protocol providing encrypted, authenticated communication over TCP.

TLS 1.3 Handshake (simplified):
1. Client Hello: supported cipher suites, random, key share
2. Server Hello: chosen cipher, certificate, key share
3. Key derivation: both sides derive symmetric session key from key exchange (ECDHE)
4. Finished: both sides verify handshake integrity
5. Application data encrypted with symmetric key

Certificate: X.509 cert binds server's public key to its domain name, signed by a Certificate Authority (CA).

Key concepts:
- Symmetric encryption (AES-256-GCM): fast, used for bulk data
- Asymmetric (RSA/ECDSA): used only in handshake for authentication
- AEAD: encryption + integrity in one operation
- HSTS: force HTTPS; certificate pinning: reject unexpected certs

Port: HTTPS = 443, MQTTS = 8883, SMTPS = 465.`,
    ['Networking']),

  card('seed-ethernet', 'Ethernet Frame Format',
    `Layer 2 (Data Link) frame structure for wired LAN communication.

Frame fields:
- Preamble (7 bytes): 10101010... for clock sync
- SFD — Start Frame Delimiter (1 byte): 10101011, marks start
- Destination MAC (6 bytes)
- Source MAC (6 bytes)
- EtherType / Length (2 bytes): 0x0800=IPv4, 0x0806=ARP, 0x86DD=IPv6
- Payload (46–1500 bytes): IP packet or other L3 data
- FCS — Frame Check Sequence (4 bytes): CRC-32 error check

MTU (Maximum Transmission Unit): 1500 bytes payload (standard Ethernet).
Jumbo frames: up to 9000 bytes (data center use, must be configured end-to-end).
VLAN tag (802.1Q): 4 extra bytes inserted after src MAC with VLAN ID.`,
    ['Networking']),

  card('seed-subnetting', 'Subnet Mask & CIDR',
    `Divides an IP address space into smaller networks.

Subnet mask: 32-bit mask where 1s = network portion, 0s = host portion.
  255.255.255.0 = /24 → 256 addresses, 254 usable hosts

CIDR notation: IP/prefix-length (e.g. 192.168.1.0/24)
  /24 → 8 host bits → 2^8 = 256 addresses
  /28 → 4 host bits → 16 addresses, 14 usable

Key addresses in a subnet:
- Network address: all host bits = 0 (e.g. 192.168.1.0) — not assignable
- Broadcast: all host bits = 1 (e.g. 192.168.1.255) — not assignable
- Usable hosts: total - 2

Common subnets:
  /32 = 1 host, /30 = 2 hosts (point-to-point), /24 = 254 hosts, /16 = 65534 hosts

Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16`,
    ['Networking']),

  // ── DSA: Heaps, Ring Buffers, Bit Manipulation ────────────────────────────
  card('seed-heap', 'Heap / Priority Queue',
    `Complete binary tree where every parent satisfies the heap property.

Min-heap: parent ≤ children → root = minimum element.
Max-heap: parent ≥ children → root = maximum element.

Stored as array: parent at i, left child at 2i+1, right child at 2i+2.

Operations:
- insert: add at end, bubble up (sift up) — O(log n)
- extractMin/Max: remove root, replace with last element, sift down — O(log n)
- peek: O(1)
- heapify (build from array): O(n)

Priority Queue: abstract data type backed by a heap. Dequeue always returns highest-priority item.

Uses: Dijkstra's algorithm, A*, task scheduling, Huffman coding, OS process scheduling (RTOS task queues).`,
    ['Software']),

  card('seed-ringbuffer', 'Ring Buffer (Circular Buffer)',
    `Fixed-size FIFO buffer where the write and read pointers wrap around when they reach the end.

Structure:
  uint8_t buf[SIZE];
  size_t head;  // write index
  size_t tail;  // read index

Write: buf[head % SIZE] = data; head++;
Read:  data = buf[tail % SIZE]; tail++;
Empty: head == tail
Full:  (head - tail) == SIZE  (or use a count)

Properties:
- O(1) read and write
- No dynamic allocation — size fixed at compile time
- Lock-free for single-producer, single-consumer (SPSC) with volatile head/tail

Essential in embedded:
- UART RX/TX buffers (ISR writes, main loop reads)
- Audio streaming (DMA writes, codec reads)
- Event/message queues in RTOS`,
    ['Software']),

  card('seed-bitmanip', 'Bit Manipulation Tricks',
    `Common bit operations used in embedded and competitive programming.

Check if power of 2:    (n > 0) && !(n & (n - 1))
Isolate lowest set bit: x & (-x)   or   x & (~x + 1)
Clear lowest set bit:   x & (x - 1)
Count set bits (popcount): __builtin_popcount(x)  (GCC)
Find highest set bit:   31 - __builtin_clz(x)     (count leading zeros)
Swap without temp:      a ^= b; b ^= a; a ^= b;
Test bit N:             (x >> N) & 1
Set bit N:              x |= (1U << N)
Clear bit N:            x &= ~(1U << N)
Toggle bit N:           x ^= (1U << N)
Sign extend N-bit val:  (x << (32-N)) >> (32-N)   (arithmetic shift)
Reverse bits:           use __builtin_bitreverse32(x) or lookup table

Bit fields in registers: always use unsigned types and 1U shifts to avoid UB.`,
    ['Software']),

  // ── Software: C++ ─────────────────────────────────────────────────────────
  card('seed-cpp-classes', 'C++ Classes & Objects',
    `A class is a user-defined type that bundles data (members) and behavior (methods) together.

class Sensor {
public:
    Sensor(int id);          // constructor
    ~Sensor();               // destructor
    int read() const;        // const method (does not modify state)
private:
    int id_;
    float lastValue_;
};

Access specifiers:
- public: accessible from anywhere
- private: only inside the class (default)
- protected: accessible in class and derived classes

Member init list (preferred over assignment in constructor body):
    Sensor::Sensor(int id) : id_(id), lastValue_(0.0f) {}

RAII (Resource Acquisition Is Initialization): acquire resources in constructor, release in destructor — guarantees cleanup on scope exit.`,
    ['Software']),

  card('seed-cpp-inheritance', 'C++ Inheritance & Polymorphism',
    `Inheritance: a derived class extends a base class.

class Shape {
public:
    virtual double area() const = 0;   // pure virtual → abstract class
    virtual ~Shape() = default;        // virtual destructor (always for polymorphic base)
};

class Circle : public Shape {
public:
    Circle(double r) : r_(r) {}
    double area() const override { return 3.14159 * r_ * r_; }
private:
    double r_;
};

Polymorphism: a base pointer can call derived methods through the vtable.
    Shape* s = new Circle(2.0);
    s->area();   // calls Circle::area() via vtable

Inheritance types:
- public: "is-a" relationship (most common)
- private: "implemented-in-terms-of"
- multiple inheritance: allowed but use sparingly (diamond problem)`,
    ['Software']),

  card('seed-cpp-templates', 'C++ Templates',
    `Generic programming — write code once that works for many types.

Function template:
    template <typename T>
    T max(T a, T b) { return (a > b) ? a : b; }
    max(3, 7);          // T = int
    max(2.5, 1.0);      // T = double

Class template:
    template <typename T, size_t N>
    class FixedArray {
        T data[N];
    public:
        T& operator[](size_t i) { return data[i]; }
    };
    FixedArray<int, 8> buf;

Compile-time: each instantiation generates a separate type → no runtime cost, but bloated binaries possible.

Modern features:
- variadic templates: template<typename... Args>
- concepts (C++20): constrain template params (template<std::integral T>)
- constexpr: evaluate at compile time`,
    ['Software']),

  card('seed-cpp-smart-pointers', 'C++ Smart Pointers',
    `Wrappers around raw pointers that automate ownership and cleanup. Defined in <memory>.

std::unique_ptr<T>: exclusive ownership, no copy, move-only.
    auto p = std::make_unique<Sensor>(42);
    // freed automatically when p goes out of scope

std::shared_ptr<T>: shared ownership via reference counting.
    auto p1 = std::make_shared<Sensor>(42);
    auto p2 = p1;   // refcount = 2
    // freed when last shared_ptr is destroyed

std::weak_ptr<T>: non-owning observer of a shared_ptr; breaks reference cycles.
    std::weak_ptr<Sensor> w = p1;
    if (auto sp = w.lock()) { sp->read(); }

Rules:
- Prefer unique_ptr by default
- Use shared_ptr only when ownership is genuinely shared
- Never mix raw new/delete with smart pointers managing the same object`,
    ['Software']),

  card('seed-cpp-stl-containers', 'C++ STL Containers',
    `Standard Template Library containers cover most data structure needs.

Sequence containers:
- std::vector<T>: dynamic array; O(1) random access, amortized O(1) push_back
- std::array<T, N>: fixed-size array on the stack; safer than C arrays
- std::deque<T>: double-ended queue; O(1) push_front/back
- std::list<T>: doubly linked list; O(1) splice, no random access
- std::forward_list<T>: singly linked list

Associative (sorted, tree-based):
- std::map<K,V> / std::set<K>: O(log n) ops, ordered iteration

Unordered (hash-based):
- std::unordered_map<K,V> / std::unordered_set<K>: average O(1) ops

Adapters: std::stack, std::queue, std::priority_queue (built on top of vector/deque).

Default to std::vector unless you have a specific reason to choose otherwise.`,
    ['Software']),

  card('seed-cpp-rule-of-three', 'C++ Rule of Three / Five / Zero',
    `Rule of Three: if a class needs a custom destructor, copy constructor, OR copy assignment operator, it almost certainly needs all three.

Rule of Five (C++11+): also define move constructor and move assignment operator if you define any of the five special members.

Rule of Zero: prefer NOT defining any of them. Use STL containers and smart pointers so the compiler-generated defaults work correctly.

class Buffer {
    std::vector<uint8_t> data_;   // manages its own memory
    // No need to define dtor/copy/move — compiler defaults work
};

If you must manage a raw resource, prefer wrapping it in unique_ptr/shared_ptr or a small RAII wrapper rather than coding all five members.`,
    ['Software']),

  card('seed-cpp-references', 'C++ References vs Pointers',
    `Reference: an alias for an existing object — must be initialized, cannot be reseated, cannot be null.

    int x = 5;
    int& r = x;     // r is another name for x
    r = 10;         // x is now 10

Pointer: a variable holding an address — can be null, can be reassigned, supports arithmetic.

When to use which:
- Function parameter, no null needed: pass by reference (T& or const T&)
- Optional parameter, may be null: use a pointer (T*) or std::optional
- Polymorphism through a base type: pointer or reference (both work via vtable)
- Owning a heap object: use a smart pointer, not raw new/delete

Rvalue reference (T&&): binds to temporaries → enables move semantics and perfect forwarding.`,
    ['Software']),

  card('seed-cpp-lambda', 'C++ Lambda Expressions',
    `Anonymous function objects. Capture variables from the surrounding scope.

    auto add = [](int a, int b) { return a + b; };
    add(3, 4);    // 7

Capture clause:
- [=]    capture by value (copy)
- [&]    capture by reference
- [x]    capture x by value
- [&x]   capture x by reference
- [this] capture enclosing class
- [=, &x] capture all by value, x by reference

Examples:
    int factor = 3;
    auto scale = [factor](int n) { return n * factor; };

    std::vector<int> v = {1,2,3};
    std::for_each(v.begin(), v.end(), [](int x) { std::cout << x; });

mutable lambda: [x]() mutable { x++; }  — modifies the captured copy.
Generic lambda (C++14+): [](auto a, auto b) { return a + b; }`,
    ['Software']),

  card('seed-c-vs-cpp', 'C vs C++',
    `C: procedural, minimal runtime, no classes/templates/exceptions.
- Pros: simple, predictable, ABI-stable, ubiquitous in OS/firmware
- Cons: manual memory management, no type-safe generics, easy to misuse pointers

C++: superset that adds OOP, templates, RAII, the STL, exceptions.
- Pros: zero-cost abstractions, RAII for resource safety, generic algorithms via templates
- Cons: more complex, larger binaries, longer compile times, exception/RTTI overhead in embedded

Embedded use:
- C dominates bare-metal/RTOS firmware (no STL/exceptions, predictable footprint)
- C++ widely used in larger embedded (Linux apps, robotics, automotive) — often "embedded C++" subset (no exceptions, no RTTI, careful with templates)
- Most C code is valid C++; main differences: stricter type checking, no implicit void* conversion, struct names vs typedef`,
    ['Software']),

  card('seed-recursion', 'Recursion',
    `A function that calls itself, breaking a problem into smaller subproblems.

Two parts:
- Base case: terminating condition that returns directly
- Recursive case: calls the function on a smaller input

Example:
    int factorial(int n) {
        if (n <= 1) return 1;       // base
        return n * factorial(n-1);  // recursive
    }

Pros: clean expression of divide-and-conquer (tree traversal, merge sort, DFS).
Cons: stack overhead per call; deep recursion can overflow stack — embedded systems prefer iteration.

Tail recursion: recursive call is the last operation; some compilers optimize into a loop (tail-call optimization, TCO).
Memoization: cache subproblem results to avoid recomputation (top-down DP).`,
    ['Software']),

  card('seed-dynamic-programming', 'Dynamic Programming',
    `Algorithmic technique that solves problems by combining solutions to overlapping subproblems and storing them.

When DP applies:
- Optimal substructure: optimal solution = combination of optimal subsolutions
- Overlapping subproblems: same subproblems solved repeatedly

Approaches:
- Top-down (memoization): recurse + cache results
- Bottom-up (tabulation): build a table from smallest subproblem up

Example: Fibonacci
    Naive recursion: O(2^n)
    Memoized:        O(n) time, O(n) space
    Bottom-up:       O(n) time, O(1) space (just keep last two values)

Classic problems: coin change, knapsack, longest common subsequence, edit distance, matrix chain multiplication.`,
    ['Software']),

  card('seed-greedy', 'Greedy Algorithms',
    `Make the locally optimal choice at each step, hoping it leads to a global optimum.

Works when: the problem has the greedy choice property (local optimum → global optimum) and optimal substructure.

Examples that work:
- Activity selection: pick earliest-finishing activity
- Huffman coding: combine two least-frequent nodes
- Dijkstra's algorithm: pick nearest unvisited node
- Kruskal's MST: pick lightest edge that doesn't form a cycle

Examples that fail with greedy (need DP):
- 0/1 knapsack (works only for fractional knapsack)
- Coin change with arbitrary denominations (works only for canonical coin systems)

Rule of thumb: try greedy first, but prove correctness — counterexamples are common.`,
    ['Software']),

  card('seed-undefined-behavior', 'Undefined Behavior (C/C++)',
    `Behavior the language standard does not define. The compiler is allowed to do anything — including time travel.

Common UB:
- Dereferencing NULL or uninitialized pointers
- Array index out of bounds
- Signed integer overflow (unsigned overflow is defined as wraparound)
- Reading from an uninitialized variable
- Modifying a const object via cast
- Data races on non-atomic shared variables
- Shifting by ≥ the width of the type (1 << 32 on 32-bit int)
- Strict aliasing violations (accessing memory through an incompatible pointer type)

Why it matters: optimizers assume UB never happens — code with UB may "work" with -O0 and silently break with -O2.

Tools: UBSan (-fsanitize=undefined), ASan, valgrind, MSVC /sanitize=address.`,
    ['Software']),

  // ── Electronics ────────────────────────────────────────────────────────────
  card('seed-diode', 'Diode',
    `Two-terminal semiconductor that conducts current in one direction (anode → cathode).

Key parameters:
- Forward voltage drop (Vf): ~0.7V silicon, ~0.3V Schottky, ~2V LED (color-dependent)
- Reverse breakdown voltage: max reverse voltage before conduction
- Forward current rating: max steady-state current

Common types:
- Standard rectifier (1N4001-7): 50V–1000V, slow recovery
- Schottky (1N5817, BAT54): low Vf (~0.3V), fast switching, leakage at high temp
- Zener: conducts in reverse above breakdown — voltage reference / clamping
- Flyback / freewheeling diode: across inductive loads (motors, relays) to absorb voltage spike when current is interrupted
- LED: emits light when forward biased; always use a current-limiting resistor

Diode equation: I = Is × (e^(V/(nVt)) − 1)`,
    ['Electronics']),

  card('seed-ohms-power-laws', "Kirchhoff's Laws",
    `Two fundamental laws of circuit analysis.

Kirchhoff's Current Law (KCL): the sum of currents entering a node equals the sum of currents leaving it.
    Σ I_in = Σ I_out
    (charge conservation)

Kirchhoff's Voltage Law (KVL): the sum of voltage drops around any closed loop equals zero.
    Σ V_loop = 0
    (energy conservation)

Combined with Ohm's Law (V = IR), KCL and KVL let you solve any linear circuit:
- Mesh analysis: write KVL for each loop, solve for loop currents
- Nodal analysis: write KCL for each node, solve for node voltages

Practical use: hand-derive op-amp gain, Wheatstone bridge balance, ladder networks.`,
    ['Electronics']),

  card('seed-voltage-regulator', 'Voltage Regulators (Linear vs Switching)',
    `Convert an unregulated input voltage to a stable, lower output voltage.

Linear regulator (LDO):
- Drops voltage as heat across a pass transistor
- Efficiency = Vout / Vin (e.g. 5V → 3.3V at 1A wastes 1.7W)
- Pros: cheap, low noise, simple (just bypass caps), fast transient response
- Cons: poor efficiency for big drops; needs heatsink at higher currents
- Examples: AMS1117, LM7805, MCP1700

Switching regulator (buck / boost / buck-boost):
- Switches transistor at high frequency (kHz–MHz); inductor + capacitor smooth the output
- Efficiency: 85–95% typical
- Pros: high efficiency, can step up (boost) or invert
- Cons: more components (inductor, diode), switching noise, more layout-sensitive
- Examples: TPS54x, MP2307, LM2596

Rule of thumb: small Vin–Vout difference at low current → LDO; otherwise → switcher.`,
    ['Electronics']),

  card('seed-pull-resistor', 'Pull-Up / Pull-Down Resistors',
    `Resistors used to set a default logic level on a digital input that would otherwise float.

Pull-up: resistor between pin and Vcc → idle HIGH; switch/IC drives LOW.
Pull-down: resistor between pin and GND → idle LOW; switch/IC drives HIGH.

Typical values:
- Strong pull (5–10 kΩ): fast response, more current draw
- Weak pull (47–100 kΩ): low power, slower edges due to RC with parasitic capacitance
- I2C bus: 4.7 kΩ pull-ups required (open-drain bus)

Internal pull resistors: most MCUs have software-enabled internal pull-ups (~30–50 kΩ); enable them via GPIO config to save board space — not strong enough for I2C.

Always pull unused inputs to a defined level — floating inputs draw power and pick up noise, causing erratic behavior.`,
    ['Electronics']),

  card('seed-decoupling', 'Decoupling & Bypass Capacitors',
    `Capacitors placed close to IC power pins to suppress noise and supply transient currents.

Why needed: when an IC switches, it draws a brief current spike. Trace inductance prevents the supply from responding instantly → voltage dip → glitches or resets.

Standard practice:
- 0.1 µF (100 nF) ceramic on every Vcc pin of every IC, placed within ~5mm of the pin
- 10 µF bulk cap near each power supply / regulator output
- Use multiple values in parallel (e.g. 1 nF + 100 nF + 10 µF) to cover a wide frequency range

Why ceramic (X7R/X5R): low ESR, low ESL → effective at high frequencies. Avoid Y5V (large capacitance change with voltage).

Bypass cap = AC short to ground for noise; bulk cap = energy reservoir for low-frequency demand.`,
    ['Electronics']),

  card('seed-impedance-matching', 'Impedance Matching',
    `Matching source and load impedance to maximize power transfer or minimize signal reflections.

For maximum power transfer: Z_load = Z_source (DC) or Z_load = Z_source* (AC, complex conjugate).

For high-speed signals (transmission lines): Z_termination = Z_0 (characteristic impedance of the trace, typically 50Ω for RF / single-ended, 100Ω differential for USB/Ethernet).

Why it matters in PCB design:
- Reflections: impedance mismatch causes signals to reflect, distorting waveforms — worst at fast edges
- Critical for: DDR, USB high-speed, HDMI, Ethernet, PCIe, MIPI CSI/DSI
- Controlled-impedance traces: layout calculator (microstrip / stripline) sizes trace width based on stack-up

Matching techniques: series termination, parallel termination, AC-coupled termination, Pi/T networks.`,
    ['Electronics']),

  card('seed-oscillator-crystal', 'Oscillator / Crystal',
    `Generates a stable clock signal for digital circuits.

Crystal (XTAL): 2-pin quartz resonator — vibrates at a precise frequency (e.g. 8 MHz, 16 MHz, 32.768 kHz). Needs an external oscillator circuit (usually two load capacitors and the MCU's internal Pierce oscillator).

Crystal oscillator (XO): self-contained 4-pin module with crystal + oscillator circuit + output buffer. Just needs power; outputs a clean square wave.

Key parameters:
- Frequency tolerance: ±10 ppm to ±100 ppm
- Load capacitance (CL): match the crystal's spec (typ. 8–22 pF) using two equal load caps
- Drive level: power dissipated in the crystal (overdriving damages it)

Common uses:
- 32.768 kHz: RTC (real-time clock) — exactly 2^15 Hz, divides cleanly into seconds
- 8/16/25 MHz: MCU main clock; internal PLL multiplies up to CPU frequency
- TCXO/OCXO: temperature-compensated / oven-controlled, used in GPS, telecom (sub-ppm stability)`,
    ['Electronics']),

  card('seed-relay-optocoupler', 'Relays & Optocouplers',
    `Components that provide electrical isolation between low-voltage control and high-voltage / noisy circuits.

Mechanical relay:
- Coil + electromagnet moves a physical contact
- Switches AC or DC, high voltage / current
- Slow (ms scale), wears out (~10^5–10^6 cycles), audible click
- Drive with NPN transistor + flyback diode across coil

Solid-state relay (SSR):
- Optically isolated TRIAC (AC) or MOSFET (DC) switch
- Silent, fast, long-lived; pricier
- Zero-cross switching reduces EMI

Optocoupler:
- LED + phototransistor in a single package
- Transfers a digital signal across an isolation barrier (kV rating)
- Used for: ground isolation, signaling between high-voltage and low-voltage domains, gate drivers, MIDI input
- Common parts: PC817, 6N137 (high-speed)`,
    ['Electronics']),

  card('seed-pcb-design', 'PCB Design Basics',
    `Printed Circuit Board — substrate (FR-4 most common) with copper traces routing signals between components.

Typical layer stack-ups:
- 2-layer: simple boards, MCU prototypes, slow signals
- 4-layer: signal / GND / PWR / signal — much better for high-speed (return-current path on adjacent ground plane)
- 6+ layers: dense designs, controlled impedance, higher pin counts

Design rules to remember:
- Keep ground plane as solid as possible — provides low-impedance return path
- Decoupling caps next to every IC power pin
- Match trace impedance for high-speed signals (USB, DDR, Ethernet)
- Length-match differential pairs and parallel buses (DDR data lanes)
- Avoid right-angle traces at high speed — use 45° or curves

Tools: KiCad (free), Altium Designer, Eagle (deprecated → Fusion), OrCAD.
Manufacturing: Gerber + drill files → fab houses (JLCPCB, OSH Park, PCBWay).`,
    ['Electronics']),

  card('seed-ground-types', 'Grounding (Analog vs Digital)',
    `Mixing fast-switching digital current with sensitive analog signals on the same ground plane creates noise.

Strategies:
- Single solid ground plane: simplest, works well for most boards if components are placed thoughtfully
- Split ground planes (AGND vs DGND): connected at a single point (the ADC's GND pin or a 0Ω jumper) to prevent digital return current from flowing under analog components
- Star grounding: each subcircuit has its own short return path to a single ground point

Common pitfalls:
- Routing a high-current digital trace across an analog signal's return path
- Splitting a ground plane and forcing return current to take a long path → forms a loop antenna → radiates EMI
- Forgetting to tie chassis ground to signal ground (ESD protection)

Rule: keep return current loops small. Place decoupling caps so the high-frequency loop is tiny.`,
    ['Electronics']),

  // ── Hardware ───────────────────────────────────────────────────────────────
  card('seed-fpga', 'FPGA',
    `Field-Programmable Gate Array — reconfigurable digital logic chip.

Architecture:
- LUTs (Look-Up Tables): implement any N-input boolean function (typically 4–6 input)
- Flip-flops: per-LUT registers
- DSP blocks: hardware multipliers / MACs
- Block RAM (BRAM): on-chip SRAM
- Routing fabric: programmable interconnect between blocks
- I/O cells: configurable as LVCMOS, LVDS, etc.

Programmed via HDL (Verilog or VHDL) → synthesis → place & route → bitstream loaded into config SRAM at power-up.

vs ASIC:
- FPGA: reprogrammable, lower NRE cost, higher unit cost, lower clock speed, more power
- ASIC: fixed function, very high NRE cost, low unit cost at volume, faster, lower power

Use cases: high-speed signal processing, prototyping, custom interfaces, networking acceleration, glue logic.
Vendors: AMD/Xilinx, Intel/Altera, Lattice, Microchip.`,
    ['Hardware']),

  card('seed-asic', 'ASIC',
    `Application-Specific Integrated Circuit — custom silicon designed for a single fixed function.

Design flow:
1. RTL design (Verilog/VHDL)
2. Functional verification (simulation, formal)
3. Synthesis → gate-level netlist
4. Place & route → physical layout
5. Sign-off: timing, power, DRC, LVS
6. Tape-out → fab → packaging → bring-up

Tradeoffs vs FPGA:
- NRE cost: $1M–$100M+ (mask sets, design, verification)
- Unit cost: cents to dollars at volume
- Performance: GHz clocks, lowest power per operation
- Risk: a bug means a respin (months + millions)

Examples: Apple M-series SoCs, Bitcoin mining chips, NVIDIA GPUs, Google TPUs, Tesla FSD chip.

When to choose ASIC: high volume (>100k units), tight power/perf targets, or differentiation that justifies the investment.`,
    ['Hardware']),

  card('seed-verilog', 'Verilog / SystemVerilog',
    `Hardware Description Language for designing digital logic — synthesizable subset describes circuits.

Combinational logic:
    assign y = a & b;
    always @(*) begin
        case (sel)
            2'b00: out = in0;
            2'b01: out = in1;
            default: out = 0;
        endcase
    end

Sequential (clocked) logic:
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) q <= 0;
        else       q <= d;
    end

Key concepts:
- wire: continuous assignment (combinational)
- reg: holds value across cycles (often a flip-flop after synthesis)
- Blocking (=) vs non-blocking (<=): use <= in clocked always blocks
- Parameterized modules with parameter / generate

SystemVerilog adds: structs, enums, interfaces, classes (for testbenches), assertions, coverage.`,
    ['Hardware']),

  card('seed-logic-gates', 'Logic Gates',
    `Building blocks of digital electronics — implement Boolean functions.

Basic gates:
- NOT (inverter): Y = ~A
- AND: Y = A & B           (1 only if both 1)
- OR:  Y = A | B           (1 if either is 1)
- XOR: Y = A ^ B           (1 if inputs differ)
- NAND: Y = ~(A & B)       — universal gate
- NOR:  Y = ~(A | B)       — universal gate
- XNOR: Y = ~(A ^ B)

CMOS implementation: each gate built from PMOS (pull-up) and NMOS (pull-down) transistor pairs. NAND uses 4 transistors, NOR uses 4. Static CMOS = no current when idle.

Universal gates: NAND or NOR alone can implement any boolean function. Manufacturers exploit this — most logic is built from NAND in standard cell libraries.

Truth tables, Karnaugh maps, and Boolean algebra (De Morgan's laws) are the tools for simplifying gate-level logic.`,
    ['Hardware']),

  card('seed-flipflop-latch', 'Flip-Flops vs Latches',
    `Both store one bit, but they differ in when they capture data.

Latch (level-sensitive):
- SR latch: cross-coupled NAND/NOR; transparent when enable is high
- D latch: D passes through to Q while EN is high; held when EN is low
- Glitches in D propagate while transparent → harder to time

Flip-Flop (edge-sensitive):
- Captures D only on the active clock edge (rising or falling)
- D Flip-Flop is the workhorse of synchronous design
- Setup time: D must be stable BEFORE the clock edge
- Hold time: D must remain stable AFTER the clock edge
- Violating setup/hold → metastability (output undefined for a while)

Variants: T (toggle), JK (set/reset/toggle), SR.

Synchronous design rule: use only edge-triggered flip-flops, all clocked from the same clock — makes timing analysis tractable.`,
    ['Hardware']),

  card('seed-pcie', 'PCIe',
    `Peripheral Component Interconnect Express — high-speed serial expansion bus.

Topology: point-to-point (not a shared bus) — each device has a dedicated link to a switch or root complex.

Lanes: each lane = 1 differential transmit pair + 1 differential receive pair (2 wires each). Devices use ×1, ×4, ×8, ×16 lanes.

Speeds (per lane, per direction):
- Gen 1: 2.5 GT/s (250 MB/s)
- Gen 2: 5 GT/s   (500 MB/s)
- Gen 3: 8 GT/s   (~985 MB/s, 128b/130b encoding)
- Gen 4: 16 GT/s  (~1.97 GB/s)
- Gen 5: 32 GT/s  (~3.94 GB/s)
- Gen 6: 64 GT/s  (PAM4 modulation)

Layered protocol: Physical (SERDES) → Data Link (TLP / DLLP, retry) → Transaction (memory/IO/config requests).

Used by: NVMe SSDs, GPUs, NICs, accelerators (TPUs, DPUs).`,
    ['Hardware']),

  card('seed-clock-domains', 'Clock Domain Crossing (CDC)',
    `When a signal crosses between two regions running on different (asynchronous) clocks, careful synchronization is needed to avoid metastability.

Single-bit CDC: 2-flop synchronizer.
    always @(posedge clk_b) begin
        sync1 <= signal_a;
        sync2 <= sync1;     // sync2 is safe to use in clk_b domain
    end
    Drops MTBF dramatically — 2 stages typical, 3 in noisy / very fast designs.

Multi-bit CDC: cannot just use 2-flop on each bit (skew between bits → corrupted value). Options:
- Gray code counter (only 1 bit changes per step) for FIFO pointers
- Async FIFO: standard pattern for crossing data buses between clock domains
- Handshake (req/ack): for occasional events

Tools: CDC linters (SpyGlass, Questa CDC) flag missed crossings.

Symptom of bad CDC: design works most of the time but fails sporadically — hardest-to-debug class of HDL bug.`,
    ['Hardware']),

  card('seed-memory-mapped-io', 'Memory-Mapped I/O vs Port-Mapped I/O',
    `Two ways a CPU communicates with peripherals.

Memory-Mapped I/O (MMIO):
- Peripheral registers appear in the CPU's normal address space
- Same load/store instructions used for memory and peripherals
- Used by: ARM (all), RISC-V, MIPS, modern x86 (PCIe MMIO)
- Pros: no special instructions, cacheable regions can be marked uncacheable per page
- Cons: peripherals consume address space

Port-Mapped (Isolated) I/O:
- Separate I/O address space, accessed with dedicated instructions (x86: IN, OUT)
- Used by: legacy x86 (keyboard controller, ISA, legacy BIOS)
- Pros: doesn't shrink memory address space
- Cons: only x86 supports it; modern devices use MMIO over PCIe anyway

In firmware: always declare MMIO pointers as volatile — otherwise the compiler may cache reads in registers and miss hardware updates.`,
    ['Hardware']),

  card('seed-ecc-memory', 'ECC Memory',
    `Error-Correcting Code memory — stores extra parity bits to detect and correct bit flips caused by cosmic rays, electrical noise, or aging cells.

SECDED (Single-Error Correct, Double-Error Detect):
- Hamming code: 8 parity bits per 64-bit word (DDR4 ECC)
- Corrects any single-bit error transparently
- Detects (but cannot correct) double-bit errors → typically raises a machine check exception

DDR5 on-die ECC: every chip has internal ECC for cell-level reliability (separate from system-level ECC across the bus).

Where used:
- Servers, datacenters, HPC: required — single-bit errors per GB-month are not negligible at scale
- Workstations, embedded with high reliability needs (medical, automotive, aerospace)

Cost: ~12.5% more DRAM chips, slightly higher latency, more expensive DIMMs.

Soft errors: transient bit flips (cosmic ray hit) — recoverable with ECC. Hard errors: permanently stuck cells — ECC marks the page bad.`,
    ['Hardware']),

  card('seed-power-rails', 'Power Rails & Power Delivery',
    `Modern SoCs need multiple voltage rails, each strictly regulated and sequenced.

Typical rails on an embedded board:
- Vbat / Vin: raw input (e.g. 5V from USB, 12V from supply, 3.7V from Li-ion)
- Vcore (~0.9–1.2V): CPU/SoC core — high current, tightly regulated
- VDDR (1.1V/1.2V/1.35V): DRAM
- 1.8V: I/O for some peripherals, PHYs
- 3.3V: most digital I/O, sensors, flash
- 5V: USB host, some legacy peripherals

Power sequencing: many SoCs require rails to come up in a specific order (e.g. core before I/O) — violating it can latch up the chip. PMICs (Power Management ICs) handle this automatically.

PDN (Power Distribution Network) goals:
- Low impedance from DC up through the board's max switching frequency
- Solid power and ground planes
- Distributed decoupling (bulk + local bypass caps)
- Avoid plane splits across high-current paths`,
    ['Hardware']),

  card('seed-thermal', 'Thermal Management',
    `Heat = power dissipation. Removing it is essential to keep silicon within its operating range (Tj_max usually 85–125°C).

Thermal resistance (θ): °C/W — how much temperature rises per watt dissipated.
    T_junction = T_ambient + P × (θ_jc + θ_cs + θ_sa)

Heat removal methods (low to high power):
- Bare package: relies on board copper to spread heat (~1–2W limit)
- Thermal pad / vias: copper pour under exposed pad, vias to inner ground plane
- Heatsink: extruded aluminum fins, attached with thermal interface material (TIM)
- Active cooling: fan + heatsink, or liquid cooling (high-end CPUs/GPUs)

Throttling: modern CPUs/SoCs measure die temperature and reduce clock/voltage when too hot — protects the chip but degrades performance.

Embedded design tips:
- Calculate worst-case dissipation with all peripherals on
- Place hot components away from temperature-sensitive parts (crystals, voltage refs)
- Add a temperature sensor + shutdown threshold for critical systems`,
    ['Hardware']),

  card('seed-jtag-vs-swd', 'JTAG vs SWD',
    `Two debug/programming interfaces for ARM Cortex-M MCUs.

JTAG (IEEE 1149.1):
- 4 mandatory pins: TCK, TMS, TDI, TDO (+ optional TRST)
- Standardized across many vendors (ARM, MIPS, Intel)
- Can chain multiple devices on one bus (boundary scan)

SWD (Serial Wire Debug, ARM-only):
- 2 pins: SWCLK, SWDIO (bidirectional data)
- Same debug capability as JTAG on ARM (halt, step, breakpoints, memory access)
- Frees up pins for other use — preferred for small Cortex-M packages
- SWO (optional 3rd pin): trace output (printf without UART)

Most ARM debuggers (J-Link, ST-Link, DAPLink) support both — switch via the debugger config. SWD has effectively replaced JTAG for new ARM designs.`,
    ['Hardware']),

  card('seed-can-physical', 'CAN Physical Layer & Transceiver',
    `CAN is a differential bus — two wires (CAN_H, CAN_L) carrying inverted signals to reject common-mode noise.

Bit states:
- Recessive (logical 1): both wires at ~2.5V, differential ≈ 0V
- Dominant (logical 0): CAN_H ≈ 3.5V, CAN_L ≈ 1.5V, differential ≈ 2V

Wired-AND arbitration: any node pulling dominant wins over recessive — enables non-destructive arbitration based on message ID priority.

Bus topology:
- Linear bus (no stars / stubs > 30cm at 1Mbps)
- 120Ω termination at BOTH ends of the bus (not in the middle)
- Up to ~40m at 1Mbps; longer at lower speeds

Transceiver IC (e.g. TJA1051, MCP2551): converts MCU's TX/RX (logic level) to differential CAN bus signals. Includes:
- Differential driver / receiver
- Common-mode chokes optional for EMI
- Bus fault protection (±58V on some parts)

CAN FD: variant supporting up to 64 bytes data (vs 8) and faster bit rates (5–8 Mbps in data phase).`,
    ['Hardware']),

  card('seed-power-sequencing', 'Reset & Brown-Out Detection',
    `Reset circuits ensure the MCU starts in a known state and stays out of trouble during voltage dips.

Power-on reset (POR):
- Internal: most MCUs have a built-in POR — releases reset once Vcc reaches a safe threshold
- External: dedicated supervisor IC (e.g. MCP1318, TPS3839) drives RESET pin; better noise immunity

Brown-out detection (BOD / BOR):
- Monitors Vcc; asserts reset if it drops below a threshold (e.g. 2.7V)
- Prevents code from running with insufficient voltage — which causes flash corruption, GPIO glitches, and undefined behavior
- Typically configurable in MCU fuses / option bytes (STM32 BOR levels, AVR fuses)

Watchdog reset: separate mechanism that resets if software hangs (see watchdog timer card).

Best practice: enable POR, BOR, and WDT in production firmware. During flashing/debug, BOR may need to be set to the lowest level so a debugger that briefly drops Vcc doesn't reset the part.`,
    ['Hardware']),

]
